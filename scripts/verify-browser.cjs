const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const ROOT = path.resolve(__dirname,'..');
const OUT = path.join(ROOT,'.build-verification');
const YAML = require('yaml');
const chapter3Directory=path.join(ROOT,'content/chap03');
const chapter3Config=YAML.parse(fs.readFileSync(path.join(chapter3Directory,'config.yaml'),'utf8'));
const chapter3IDs=chapter3Config.sources.flatMap(name=>[...fs.readFileSync(path.join(chapter3Directory,name),'utf8').matchAll(/^id: ([a-z][a-z0-9_-]*)$/gm)].map(match=>match[1]));
fs.mkdirSync(OUT,{recursive:true});
function assert(value,message) { if (!value) throw Error(message); }
(async()=>{
  const report=[];
  for (const channel of ['chrome','msedge']) {
    const browser = await chromium.launch({channel,headless:true});
    const context = await browser.newContext({viewport:{width:1440,height:900},offline:true});
    for (const number of [1,3]) {
      const page = await context.newPage();
      const errors=[], requests=[];
      page.on('pageerror',error=>errors.push(error.message));
      page.on('console',message=>{if(message.type()==='error') errors.push(message.text());});
      page.on('request',request=>{if (/^https?:/.test(request.url())) requests.push(request.url());});
      const url = pathToFileURL(path.join(ROOT,'dist',`Chap${number}.html`)).href;
      await page.goto(url);
      await page.waitForFunction(()=>window.Reveal?.isReady());
      await page.evaluate(()=>document.fonts.ready);
      assert(await page.evaluate(()=>Reveal.getConfig().width===1280 && Reveal.getConfig().height===720),'16:9 dimensions');
      await page.keyboard.press('ArrowRight');
      if (number===1) {
        await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch01-p002');
        assert(await page.locator('.katex').count()>0,'Chapter 1 inline/table math');
        assert(await page.locator('svg[role=img]').count()>0,'Chapter 1 inline SVG');
        assert(await page.locator('aside.notes').count()>0,'speaker notes structure');
        await page.goto(url+'#/ch01-p081');
        await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch01-p081');
        await page.keyboard.press('ArrowRight');
        assert(await page.locator('#ch01-p081 .fragment.visible').count()===1,'progressive fragment');
        await page.screenshot({path:path.join(OUT,channel+'-chap1.png')});
        const popupPromise=page.waitForEvent('popup');
        await page.keyboard.press('s');
        const popup=await popupPromise;
        await popup.waitForLoadState('domcontentloaded');
        await popup.waitForTimeout(1800);
        const notesText=await popup.locator('body').innerText();
        report.push({channel,speakerView:notesText.slice(0,350)});
        await popup.close();
      } else {
        const expected=chapter3IDs.length;
        assert(await page.locator('section.slide').count()===expected,'Chapter 3 current source count');
        assert(await page.locator('section.slide table').count()===0,'Chapter 3 uses LaTeX arrays instead of HTML tables');
        await page.goto(url+'#/ch3-005');
        await page.waitForFunction(()=>Reveal.isReady() && Reveal.getCurrentSlide().id==='ch3-005');
        assert(await page.locator('#ch3-005 .katex').count()>0,'joint CDF math');
        await page.keyboard.press('ArrowRight');
        assert(await page.locator('#ch3-005 .fragment.visible').count()===1,'explicit Markdown fragments');
        await page.evaluate(()=>Reveal.slide(4,0,999));
        await page.waitForTimeout(300);
        await page.screenshot({path:path.join(OUT,channel+'-chap3.png')});
        await page.evaluate(()=>Reveal.slide(5,0,999));
        await page.waitForTimeout(300);
        await page.screenshot({path:path.join(OUT,channel+'-chap3-diagram.png')});
        await page.evaluate(()=>Reveal.slide(55,0,999));
        await page.waitForTimeout(300);
        await page.screenshot({path:path.join(OUT,channel+'-chap3-dense.png')});
        assert(JSON.stringify(await page.evaluate(()=>Reveal.getSlides().map(slide=>slide.id)))===JSON.stringify(chapter3IDs),'Chapter 3 ID order');
        await page.goto(url+'#/ch3-012');
        await page.waitForFunction(()=>Reveal.getCurrentSlide().id==='ch3-012');
        await page.evaluate(()=>Reveal.navigateFragment(-1));
        assert(await page.locator('#ch3-012 .fragment.visible').count()===0,'Joint table starts hidden');
        await page.keyboard.press('ArrowRight');
        assert(await page.locator('#ch3-012 .fragment.visible').count()===1,'First step reveals the joint table');
        assert(await page.locator('#ch3-012 .fragment.visible .katex-display').count()===1,'Joint table rendered as editable LaTeX');
        assert(await page.locator('#ch3-012 .katex-mathml mtable > mtr').count()===5,'Joint table header and four body rows');
        assert(await page.locator('#ch3-012 .katex-mathml mtable > mtr > mtd').count()===30,'Joint table has six columns in every row');
        assert(!/[<>]|\$/.test(await page.locator('#ch3-012 .slide-content').innerText()),'No raw HTML or unmatched math delimiters in table');
        await page.keyboard.press('ArrowLeft');
        assert(await page.locator('#ch3-012 .fragment.visible').count()===0,'Back hides the joint table');
        await page.evaluate(()=>Reveal.navigateFragment(Infinity));
        await page.waitForTimeout(600);
        await page.screenshot({path:path.join(OUT,channel+'-chap3-joint-table.png')});
        const audit=[];
        for(let index=0;index<expected;index++) {
          const result=await page.evaluate(index=>{
            Reveal.slide(index,0,999);
            fitSlideContents();
            const slide=Reveal.getCurrentSlide(), body=slide.querySelector('.slide-content');
            const rect=body.getBoundingClientRect(), footer=slide.querySelector('footer').getBoundingClientRect();
            return {id:slide.id,bottom:rect.bottom,footer:footer.top};
          },index);
          if(result.bottom>result.footer+1) audit.push(result);
        }
        assert(audit.length===0,'full deck overflow: '+JSON.stringify(audit));
        const overflow = await page.evaluate(()=>Array.from(document.querySelectorAll('section.slide')).map(slide=>{
          const body=slide.querySelector('.slide-content'); const rect=body.getBoundingClientRect(); const footer=slide.querySelector('footer').getBoundingClientRect();
          return {id:slide.id,bottom:rect.bottom,footer:footer.top};
        }).filter(x=>x.bottom>x.footer+1));
        assert(overflow.length===0,'slide body overflow: '+JSON.stringify(overflow.slice(0,5)));
      }
      await page.keyboard.press('Escape');
      assert(await page.evaluate(()=>Reveal.isOverview()),'overview key');
      await page.keyboard.press('Escape');
      await page.keyboard.press('f');
      const fullscreen=await page.evaluate(()=>!!document.fullscreenElement);
      assert(fullscreen,'fullscreen key');
      await page.keyboard.press('Escape');
      assert(!requests.length,'network dependency: '+requests.join(','));
      assert(!errors.length,'console errors: '+errors.join('; '));
      assert(await page.locator('.katex-error').count()===0,'math rendering errors');
      if(number===3) {
        await page.goto(url+'?print-pdf');
        await page.waitForFunction(expected=>document.querySelectorAll('.pdf-page').length===expected,chapter3IDs.length);
        await page.evaluate(()=>document.fonts.ready);
        assert(await page.evaluate(()=>Array.from(document.querySelectorAll('section.slide')).every(slide=>slide.querySelector('.slide-content').getBoundingClientRect().bottom<=slide.querySelector('footer').getBoundingClientRect().top+1)),'print content boundaries');
      }
      report.push({channel,chapter:number,offline:true,networkRequests:requests.length,consoleErrors:errors.length,fullscreen});
      await page.close();
    }
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT,'browser-report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
