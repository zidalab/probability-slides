// Run from the project root: node scripts/verify-chap5.cjs
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const YAML = require('yaml');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, '.build-verification', 'chap5');
const SOURCE = path.join(ROOT,'content','chap05');
const config = YAML.parse(fs.readFileSync(path.join(SOURCE,'config.yaml'),'utf8'));
const expectedIDs = config.sources.flatMap(file=>{
  const text=fs.readFileSync(path.join(SOURCE,file),'utf8').replaceAll('\r\n','\n');
  return text.split(/^<!-- slide -->\s*$/m).slice(1).map(chunk=>YAML.parse(chunk.trim().match(/^---\n([\s\S]*?)\n---/)[1]).id);
});
function assert(condition, message) {
  if (!condition) throw new Error(message);
}
async function verify(channel) {
  const browser = await chromium.launch({channel, headless:true});
  try {
    const context = await browser.newContext({offline:true, viewport:{width:1280,height:720}});
    const page = await context.newPage();
    const errors = [], network = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('request', request => {
      if (/^https?:/.test(request.url())) network.push(request.url());
    });
    const url = pathToFileURL(path.join(ROOT, 'dist', 'Chap5.html')).href;
    await page.goto(url);
    await page.waitForFunction(() => window.Reveal?.isReady());
    await page.evaluate(() => document.fonts.ready);
    const inventory = await page.evaluate(() => ({
      ids: Reveal.getSlides().map(slide => slide.id),
      math: document.querySelectorAll('.katex').length,
      notes: document.querySelectorAll('aside.notes').length,
      badImages: [...document.querySelectorAll('img')].filter(image => !image.complete || !image.naturalWidth).length,
      config: {width:Reveal.getConfig().width, height:Reveal.getConfig().height},
      invalidMath: document.querySelectorAll('.katex-error').length
    }));
    assert(JSON.stringify(inventory.ids) === JSON.stringify(expectedIDs), 'HTML IDs and ordering must match Markdown');
    assert(inventory.config.width === 1280 && inventory.config.height === 720, '16:9 slide dimensions');
    assert(inventory.math > 0 && inventory.invalidMath === 0, 'Math rendering');
    assert(inventory.notes > 0 && inventory.badImages === 0, 'Notes and embedded images');
    await page.keyboard.press('ArrowRight');
    assert(await page.evaluate(() => Reveal.getCurrentSlide().id === 'ch05-p002'), 'Arrow navigation');
    await page.goto(url + '#/ch05-p011');
    await page.waitForFunction(() => Reveal.getCurrentSlide().id === 'ch05-p011');
    await page.keyboard.press('Escape');
    assert(await page.evaluate(() => Reveal.isOverview()), 'Overview mode');
    await page.keyboard.press('Escape');
    await page.goto(url+'#/ch05-p021');
    await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch05-p021');
    await page.evaluate(()=>Reveal.navigateFragment(Infinity));
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch05-p021-demo');
    await page.waitForFunction(()=>Number(document.querySelector('[data-clt-demo]').dataset.run)>0);
    assert(await page.locator('.present [data-clt-demo]').count()===1,'Interactive demo immediately follows the dice introduction');
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch05-p021-1');
    assert(await page.locator('.present svg.course-plot').count()===2,'The next slide retains exact dice distributions');
    await page.evaluate(()=>Reveal.navigateFragment(-1));
    await page.keyboard.press('ArrowRight');
    assert(await page.locator('.present .fragment.visible svg.course-plot').count()===1,'Demo reveals the next distribution');
    // A problem is visible before its solution; next/back remain on the same slide.
    await page.goto(url+'#/ch05-p028');
    await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch05-p028');
    await page.evaluate(()=>Reveal.navigateFragment(-1));
    assert(await page.locator('.present .component-example').count()===1,'Tinted example statement');
    assert(await page.locator('.present .fragment.visible').count()===0,'Solution initially hidden');
    await page.keyboard.press('ArrowRight');
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p028' && Reveal.getIndices().f===0),'First click reveals solution');
    await page.keyboard.press('ArrowLeft');
    assert(await page.locator('.present .fragment.visible').count()===0,'Back hides the teaching step');
    await page.locator('.navigate-right').click();
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p028' && Reveal.getIndices().f===0),'Mouse next reveals a step');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Space');
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p028' && Reveal.getIndices().f===0),'Space reveals solution');
    await page.evaluate(()=>Reveal.navigateFragment(Infinity));
    await page.locator('.navigate-right').click();
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p029'),'Next moves on after all steps');
    const fragmentInventory=await page.evaluate(()=>({
      animatedSlides:Reveal.getSlides().filter(slide=>slide.querySelector('.fragment')).length,
      steps:document.querySelectorAll('.slide .fragment').length,
      examples:document.querySelectorAll('.component-example').length
    }));
    assert(fragmentInventory.animatedSlides>0 && fragmentInventory.examples>0,'Explicit Markdown cards and teaching steps');
    // Optional full-page visual audit, kept outside source and distribution directories.
    if (process.argv.includes('--screenshots') && channel === 'chrome') {
      for (let index=0; index<inventory.ids.length; index++) {
        await page.evaluate(i => { Reveal.slide(i); Reveal.navigateFragment(Infinity); }, index);
        await page.waitForTimeout(210);
        await page.screenshot({path:path.join(OUT, `${inventory.ids[index]}.png`)});
      }
    }
    const overflow=[];
    for (let index=0;index<inventory.ids.length;index++) {
      await page.evaluate(i=>{Reveal.slide(i);Reveal.navigateFragment(Infinity);},index);
      const result=await page.evaluate(()=>{
        const slide=Reveal.getCurrentSlide(),body=slide.querySelector('.slide-content');
        const bounds=body.getBoundingClientRect(),footer=slide.querySelector('footer').getBoundingClientRect();
        const bad=[...body.querySelectorAll(':scope > *, .katex-html, img, svg, .column > *')]
          .filter(el=>!el.closest('aside.notes')).filter(el=>{
            const rect=el.getBoundingClientRect();
            return rect.bottom>footer.top-8||rect.right>bounds.right+3||rect.left<bounds.left-3;
          });
        return {id:slide.id,bad:bad.length,transform:body.style.transform,
          positioned:body.querySelectorAll('.position-block').length,
          bodySize:getComputedStyle(body).fontSize,
          badTitle:slide.querySelector('h2').textContent.includes('原课件')};
      });
      if(result.bad) overflow.push(result.id);
      assert(!result.transform && !result.positioned && result.bodySize==='28px', `${result.id}: fixed readable typography`);
      assert(!result.badTitle, `${result.id}: meaningful title`);
    }
    assert(overflow.length===0, `Slide overflow: ${overflow.join(', ')}`);
    const graphics=await page.evaluate(()=>document.querySelectorAll('svg.course-plot').length);
    assert(graphics>0,'Build-time native distribution plots');
    for(const id of expectedIDs) {
      await page.evaluate(id=>{Reveal.slide(Reveal.getSlides().findIndex(slide=>slide.id===id));Reveal.navigateFragment(Infinity);},id);
      const clipped = await page.locator('.present svg.course-plot').evaluateAll(plots=>plots.flatMap(svg=>[...svg.querySelectorAll('text')].filter(text=>{
        const box=text.getBBox(),view=svg.viewBox.baseVal;
        return box.x < -1 || box.y < -1 || box.x+box.width > view.width+1 || box.y+box.height > view.height+1;
      }).map(text=>text.textContent)));
      assert(!clipped.length, id+': clipped plot labels '+clipped.join(', '));
      const overlapping = await page.locator('.present svg.course-plot').evaluateAll(plots=>plots.flatMap(svg=>{
        const labels=[...svg.querySelectorAll('text')].filter(text=>text.textContent.trim()).map(text=>({box:text.getBBox(),text:text.textContent}));
        const pairs=[];
        for(let i=0;i<labels.length;i++) for(let j=i+1;j<labels.length;j++) {
          const a=labels[i].box,b=labels[j].box;
          if(Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>2 && Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>2) pairs.push(labels[i].text+' / '+labels[j].text);
        }
        return pairs;
      }));
      assert(!overlapping.length,id+': overlapping plot labels '+overlapping.join(', '));
    }
    assert(errors.length === 0, `Browser errors: ${errors.join('; ')}`);
    assert(network.length === 0, `Network requests: ${network.join('; ')}`);
    return {channel, slides:inventory.ids.length, math:inventory.math, notes:inventory.notes, badImages:inventory.badImages, plots:graphics, ...fragmentInventory, overflow, errors, network};
  } finally {
    await browser.close();
  }
}
(async () => {
  fs.mkdirSync(OUT, {recursive:true});
  const report = [];
  for (const channel of ['chrome','msedge']) report.push(await verify(channel));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
