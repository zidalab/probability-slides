// Offline browser checks for a standalone deck. Optional --screenshots saves every slide.
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const YAML=require('yaml');
const ROOT=path.resolve(__dirname,'..');
const id=process.argv.slice(2).find(arg=>!arg.startsWith('-'))||'chap2-review';
function assert(condition,message){if(!condition)throw Error(message)}
assert(/^[a-z][a-z0-9_-]*$/.test(id),'Use a deck ID, not a filesystem path');
const directory=path.join(ROOT,'content/decks',id);
const config=YAML.parse(fs.readFileSync(path.join(directory,'config.yaml'),'utf8'));
const expectedIDs=config.sources.flatMap(file=>{
 const source=fs.readFileSync(path.join(directory,file),'utf8').replaceAll('\r\n','\n');
 return source.split(/^<!-- slide -->\s*$/m).slice(1).map(chunk=>YAML.parse(chunk.trim().match(/^---\n([\s\S]*?)\n---/)[1]).id);
});
const OUT=path.join(ROOT,'.build-verification/decks',id);
fs.mkdirSync(OUT,{recursive:true});
(async()=>{
 const report=[];
 for(const channel of ['chrome','msedge']){
  const browser=await chromium.launch({channel,headless:true});
  try{
   const context=await browser.newContext({offline:true,viewport:{width:1280,height:720}});
   const page=await context.newPage();
   const errors=[],network=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
   page.on('request',request=>{if(/^https?:/.test(request.url()))network.push(request.url())});
   const url=pathToFileURL(path.join(ROOT,'dist',config.output)).href;
   await page.goto(url);await page.waitForFunction(()=>Reveal?.isReady());await page.evaluate(()=>document.fonts.ready);
   const inventory=await page.evaluate(()=>({
    ids:Reveal.getSlides().map(slide=>slide.id),
    math:document.querySelectorAll('.katex').length,
    plots:document.querySelectorAll('svg.course-plot').length,
    notes:document.querySelectorAll('aside.notes').length,
    fragments:document.querySelectorAll('.slide .fragment').length,
    badImages:[...document.querySelectorAll('img')].filter(image=>!image.complete||!image.naturalWidth).length,
    width:Reveal.getConfig().width,height:Reveal.getConfig().height
   }));
   assert(JSON.stringify(inventory.ids)===JSON.stringify(expectedIDs),'HTML slide IDs/order must match source');
   assert(inventory.width===1280&&inventory.height===720,'16:9 dimensions');
   assert(inventory.badImages===0&&await page.locator('.katex-error').count()===0,'Image/math rendering');
   const animated=await page.evaluate(()=>Reveal.getSlides().find(slide=>slide.querySelector('.fragment'))?.id);
   if(animated){
    await page.goto(url+'#/'+animated);await page.waitForFunction(id=>Reveal.getCurrentSlide().id===id,animated);
    await page.evaluate(()=>Reveal.navigateFragment(-1));
    await page.keyboard.press('ArrowRight');assert(await page.evaluate(id=>Reveal.getCurrentSlide().id===id&&Reveal.getIndices().f===0,animated),'First step reveals without turning page');
    await page.keyboard.press('ArrowLeft');assert(await page.evaluate(()=>Reveal.getIndices().f===-1),'Back hides the step');
    await page.locator('.navigate-right').click();assert(await page.evaluate(()=>Reveal.getIndices().f===0),'Mouse next reveals a step');
   }
   const audit=[];
   for(const slideID of expectedIDs){
    await page.evaluate(id=>{const slide=document.getElementById(id),position=Reveal.getIndices(slide);Reveal.slide(position.h,position.v);Reveal.navigateFragment(Infinity)},slideID);
    const result=await page.evaluate(()=>{
     const slide=Reveal.getCurrentSlide(),body=slide.querySelector('.slide-content'),area=body.getBoundingClientRect(),footer=slide.querySelector('footer').getBoundingClientRect();
     const elements=[...body.querySelectorAll('p,h3,li,.component,.katex-html,img,svg')].filter(element=>!element.closest('aside.notes')&&element.getBoundingClientRect().width>0);
     const overflow=elements.map(element=>({tag:element.tagName,text:element.textContent.slice(0,90),rect:element.getBoundingClientRect()})).filter(({rect})=>rect.left<area.left-2||rect.right>area.right+2||rect.bottom>footer.top-6);
     return {id:slide.id,fontSize:getComputedStyle(body).fontSize,transform:body.style.transform,bottom:area.bottom,footer:footer.top,overflow:overflow.map(o=>({tag:o.tag,text:o.text,left:o.rect.left,right:o.rect.right,bottom:o.rect.bottom}))};
    });
    assert(result.fontSize==='28px'&&!result.transform,'Fixed 28px body without per-slide shrinking: '+slideID);
    if(result.overflow.length||result.bottom>result.footer-6)audit.push(result);
    if(process.argv.includes('--screenshots')&&channel==='chrome'){
     await page.waitForTimeout(650);await page.screenshot({path:path.join(OUT,slideID+'.png')});
    }
   }
   fs.writeFileSync(path.join(OUT,channel+'-layout.json'),JSON.stringify(audit,null,2));
   assert(!audit.length,'Slide overflow: '+JSON.stringify(audit));
   await page.keyboard.press('Escape');assert(await page.evaluate(()=>Reveal.isOverview()),'Overview');await page.keyboard.press('Escape');
   await page.keyboard.press('f');assert(await page.evaluate(()=>!!document.fullscreenElement),'Fullscreen');await page.keyboard.press('Escape');
   await page.goto(url+'?print-pdf');await page.waitForFunction(count=>document.querySelectorAll('.pdf-page').length===count,expectedIDs.length);await page.evaluate(()=>document.fonts.ready);
   const printOverflow=await page.evaluate(()=>[...document.querySelectorAll('section.slide')].filter(slide=>slide.querySelector('.slide-content').getBoundingClientRect().bottom>slide.querySelector('footer').getBoundingClientRect().top-6).map(slide=>slide.id));
   assert(!printOverflow.length,'Print layout overflow: '+printOverflow.join(', '));
   if(channel==='chrome')await page.pdf({path:path.join(OUT,'print.pdf'),printBackground:true});
   assert(!errors.length&&!network.length,'Console/network: '+JSON.stringify({errors,network}));
   report.push({channel,...inventory,offline:true,consoleErrors:errors.length,networkRequests:network.length,layout:'pass',print:'pass'});
  }finally{await browser.close()}
 }
 fs.writeFileSync(path.join(OUT,'browser-report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
})().catch(error=>{console.error(error);process.exitCode=1});
