// Real-browser checks against enumeration of the six ordered physical-ball draws.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const ROOT = path.resolve(__dirname,'..');
const OUT = path.join(ROOT,'.build-verification/cdf-region');
const url = pathToFileURL(path.join(ROOT,'dist/Chap3.html')).href+'#/ch3-023';
function expected(x,y) {
  const balls = [1,2,2];
  let count = 0;
  for (let i=0;i<3;i++) for (let j=0;j<3;j++) if(i!==j && balls[i]<=x && balls[j]<=y) count++;
  return count===0?'0':count===6?'1':`${count/2}/3`;
}
async function screenPoint(page,x,y) {
  return page.locator('.cdf-region-chart').evaluate((svg,[x,y])=>{
    const point = new DOMPoint(44+(x+.5)/4*486,250-(y+.5)/4*236).matrixTransform(svg.getScreenCTM());
    return {x:point.x,y:point.y};
  },[x,y]);
}
async function assertValue(page,x,y) {
  assert.equal(await page.locator('[data-cdf-region]').getAttribute('data-value'),expected(x,y),`F(${x},${y})`);
  const displayed = await page.locator('[data-cdf-coordinate]').textContent();
  assert.equal(displayed,`x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`);
  assert.equal(await page.evaluate(()=>Reveal.getCurrentSlide().id),'ch3-023','Interaction must not flip slides');
}
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  for (const channel of ['msedge','chrome']) {
    const browser = await chromium.launch({channel,headless:true});
    try {
      const context = await browser.newContext({offline:true,viewport:{width:1280,height:720},hasTouch:true});
      const page = await context.newPage();
      const errors = [], requests = [];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
      await page.goto(url);
      await page.waitForFunction(()=>window.Reveal?.isReady() && document.querySelector('[data-cdf-region]')?.dataset.value==='0');
      await page.evaluate(async()=>{await document.fonts.ready;fitSlideContents();});
      assert.equal(await page.locator('[data-cdf-region]').count(),1);
      assert.equal(await page.locator('#ch3-023 [data-cdf-region]').count(),1);
      // Include the left limits and exact boundaries of both jump coordinates.
      for (const x of [-.25,.999,1,1.001,1.5,1.999,2,2.001,3.25]) {
        for (const y of [-.25,.999,1,1.001,1.5,1.999,2,2.001,3.25]) {
          const point = await screenPoint(page,x,y);
          await page.mouse.move(point.x,point.y);
          assert.equal(await page.locator('[data-cdf-region]').getAttribute('data-value'),expected(x,y),`Pointer F(${x},${y})`);
          assert.equal(await page.locator('.cdf-region-areas .is-active').count(),1);
        }
      }
      for (const button of await page.locator('[data-cdf-sample]').all()) {
        const [x,y] = (await button.getAttribute('data-cdf-sample')).split(',').map(Number);
        await button.click();await assertValue(page,x,y);
      }
      const toggle = page.locator('[data-cdf-points]');
      await toggle.click();assert.equal(await toggle.getAttribute('aria-pressed'),'false');
      assert.equal(await page.locator('.cdf-region-probability').isVisible(),false);
      await toggle.click();assert.equal(await page.locator('.cdf-region-probability circle').count(),3);
      assert.equal(await page.locator('.cdf-region-probability').isVisible(),true);
      await page.locator('[data-cdf-sample="2,2"]').click();
      await page.locator('.cdf-region-chart').focus();
      await page.keyboard.press('ArrowLeft');await assertValue(page,1.9,2);
      await page.keyboard.press('Shift+ArrowRight');await assertValue(page,1.91,2);
      // CSS transforms from Reveal and content fitting must not change probe coordinates.
      for (const viewport of [{width:960,height:540},{width:1600,height:900}]) {
        await page.setViewportSize(viewport);
        await page.evaluate(()=>{Reveal.layout();fitSlideContents();});
        const point = await screenPoint(page,2,1);
        await page.mouse.click(point.x,point.y);
        await assertValue(page,2,1);
      }
      const touchPoint = await screenPoint(page,1,2);
      await page.touchscreen.tap(touchPoint.x,touchPoint.y);await assertValue(page,1,2);
      await page.setViewportSize({width:1280,height:720});
      await page.evaluate(()=>{Reveal.layout();fitSlideContents();});
      await page.locator('[data-cdf-sample="1.5,2.5"]').click();
      await page.evaluate(()=>{const i=Reveal.getIndices();Reveal.slide(i.h,i.v,99);});
      await page.waitForFunction(()=>[...document.querySelectorAll('#ch3-023 .fragment')].every(el=>getComputedStyle(el).opacity==='1'));
      const layout = await page.locator('#ch3-023').evaluate(slide=>({
        bottom:slide.querySelector('.slide-content').getBoundingClientRect().bottom,
        footer:slide.querySelector('footer').getBoundingClientRect().top,
        overflow:[...slide.querySelectorAll('.column,.cdf-region,.cdf-region-presets')].some(el=>el.scrollWidth>el.clientWidth+2)
      }));
      assert(layout.bottom<layout.footer,'Content must fit above footer');
      assert.equal(layout.overflow,false,'No horizontal overflow');
      assert.equal(await page.locator('#ch3-023 .katex-error').count(),0);
      await page.screenshot({path:path.join(OUT,`${channel}.png`)});
      // Keyboard navigation still works outside the explorer; revisiting preserves it.
      await page.locator('#ch3-023 h2').click();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.evaluate(()=>Reveal.getCurrentSlide().id),'ch3-024');
      await page.keyboard.press('ArrowLeft');
      await page.locator('[data-cdf-sample="2,2"]').click();await assertValue(page,2,2);
      assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
      console.log(`${channel}: 81 probe positions, presets, boundaries, keyboard, touch, scaling, navigation and offline checks passed.`);
      await context.close();
    } finally {await browser.close();}
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
