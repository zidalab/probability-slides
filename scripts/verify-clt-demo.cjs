// Browser regression for independent n/m controls, sampling, numeric axes and cancellation.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const ROOT = path.resolve(__dirname,'..');
const OUT = path.join(ROOT,'.build-verification','clt-demo');
fs.mkdirSync(OUT,{recursive:true});
const assert = (ok,message) => {if(!ok)throw Error(message);};

async function verify(channel) {
  const browser = await chromium.launch({channel,headless:true});
  try {
    const page = await browser.newPage({offline:true,viewport:{width:1280,height:720}});
    const errors=[],network=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
    page.on('request',request=>{if(/^https?:/.test(request.url()))network.push(request.url());});
    // Stable pseudo-random stream makes statistical checks reproducible.
    await page.addInitScript(()=>{
      let seed=20261125;
      Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    });
    const url=pathToFileURL(path.join(ROOT,'dist/Chap5.html')).href;
    await page.goto(url+'#/ch05-p021-demo');
    await page.waitForFunction(()=>Reveal?.isReady() && Number(document.querySelector('[data-clt-demo]')?.dataset.run)>0);
    await page.evaluate(()=>document.fonts.ready);
    const widget=page.locator('[data-clt-demo]');
    assert(await page.evaluate(()=>{
      const ids=Reveal.getSlides().map(slide=>slide.id);
      return ids[ids.indexOf('ch05-p021')+1]==='ch05-p021-demo';
    }),'Demo must immediately follow the requested slide');

    async function sample(n,m) {
      const previous=Number(await widget.getAttribute('data-run'));
      await widget.evaluate((w,{n,m})=>{
        w.querySelector('[data-clt-n]').value=n;
        const input=w.querySelector('[data-clt-m]');input.value=m;
        input.dispatchEvent(new Event('change',{bubbles:true}));
      },{n,m});
      await page.waitForFunction(({previous,n,m})=>{
        const w=document.querySelector('[data-clt-demo]');
        return Number(w.dataset.run)>previous && Number(w.dataset.n)===n && Number(w.dataset.m)===m && w.getAttribute('aria-busy')==='false';
      },{previous,n,m},{timeout:60000});
      return audit(n,m);
    }

    async function audit(n,m) {
      const result=await widget.evaluate(w=>{
        const svg=w.querySelector('svg'),rect=svg.getBoundingClientRect(),v=svg.viewBox.baseVal;
        const bars=[...svg.querySelectorAll('.clt-demo-bar')];
        const labels=[...svg.querySelectorAll('text')];
        return {n:Number(w.dataset.n),m:Number(w.dataset.m),mean:Number(w.dataset.mean),variance:Number(w.dataset.variance),
          area:bars.reduce((sum,b)=>sum+Number(b.dataset.density)*Number(b.dataset.width),0),
          observations:bars.reduce((sum,b)=>sum+Number(b.dataset.count),0),counts:bars.map(b=>Number(b.dataset.count)),
          badLabels:labels.filter(t=>{const b=t.getBBox();return b.x<0 || b.y<0 || b.x+b.width>v.width+1 || b.y+b.height>v.height+1;}).map(t=>t.textContent),
          badGeometry:[...svg.querySelectorAll('rect,path')].some(el=>[...el.attributes].some(a=>/NaN|Infinity/.test(a.value))),
          bottom:w.getBoundingClientRect().bottom,footer:w.closest('section').querySelector('footer').getBoundingClientRect().top,
          curve:svg.querySelector('.clt-demo-normal').getAttribute('d'),width:rect.width};
      });
      assert(result.n===n && result.m===m,`n/m labels: ${n}/${m}`);
      assert(result.observations===m,`Exactly m observations: ${n}/${m}`);
      assert(Math.abs(result.area-1)<1e-10,`Histogram area: ${n}/${m}`);
      assert(Math.abs(result.mean-3.5*n)<7*Math.sqrt(35*n/(12*m)),`Mean uses n, not m: ${n}/${m}`);
      assert(Math.abs(result.variance/(35*n/12)-1)<.15,`Variance uses n, not m: ${n}/${m}`);
      assert(!result.badLabels.length && !result.badGeometry,'Numeric chart coordinates and labels: '+JSON.stringify({labels:result.badLabels,badGeometry:result.badGeometry}));
      assert(result.bottom<result.footer-8,'Widget fits the slide');
      return result;
    }

    const initial=await audit(1,10000);
    if(channel==='chrome')await page.screenshot({path:path.join(OUT,'n1-m10000.png')});
    const moreTrials=await sample(1,50000);
    assert(moreTrials.counts.length===6 && moreTrials.counts.every(count=>Math.abs(count/50000-1/6)<.02),'Increasing m preserves the one-die uniform distribution');
    assert(initial.curve===moreTrials.curve,'The theoretical normal curve is not fitted to m samples');
    const twoDice=await sample(2,10000);
    assert(twoDice.counts[5]>4*twoDice.counts[0],'Two dice form the triangular distribution');
    await sample(10,5000);
    const manyDice=await sample(100,20000);
    if(channel==='chrome')await page.screenshot({path:path.join(OUT,'n100-m20000.png')});
    const runBefore=await widget.getAttribute('data-run');
    await page.locator('[data-clt-mode="standard"]').click();
    const standardized=await audit(100,20000);
    assert(await widget.getAttribute('data-run')===runBefore,'Changing coordinates reuses the same samples');
    assert(standardized.curve===manyDice.curve,'Affine x/density transformation keeps curve alignment');
    assert((await page.locator('[data-clt-theory]').innerText()).includes('μ = 0'),'Standardized theoretical mean');
    if(channel==='chrome')await page.screenshot({path:path.join(OUT,'standardized.png')});

    await page.locator('[data-clt-mode="sum"]').click();
    await sample(1,500);
    await page.locator('[data-clt-n-slider]').focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>document.querySelector('[data-clt-demo]').dataset.n==='2');
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p021-demo'),'Slider arrow key must not turn the slide');
    assert(await page.locator('[data-clt-n]').inputValue()==='2','Keyboard increments the actual dice count');
    await sample(10000,500);

    // Largest controls: the real dice loop must yield so stop/input events can run.
    const priorRun=await widget.getAttribute('data-run');
    await widget.evaluate(w=>{
      const input=w.querySelector('[data-clt-m]');input.value=50000;
      input.dispatchEvent(new Event('change',{bubbles:true}));
    });
    await page.waitForFunction(()=>document.querySelector('[data-clt-demo]').getAttribute('aria-busy')==='true');
    assert(await page.evaluate(()=>{const p=document.querySelector('[data-clt-demo] progress');return p.value>0 && p.value<1;}),'Large simulation reports progress');
    await page.locator('[data-clt-run]').click();
    assert(await widget.getAttribute('aria-busy')==='false','Large simulation can be stopped');
    assert(await widget.getAttribute('data-run')===priorRun,'Stopped run must not overwrite the previous result');
    await sample(10,1000);
    await page.waitForTimeout(50);
    assert(await widget.getAttribute('data-n')==='10' && await widget.getAttribute('data-m')==='1000','Cancelled work cannot overwrite a newer result');

    // Controls do not steal ordinary deck navigation after focus leaves the widget.
    await page.locator('h2').filter({hasText:'骰子求和：互动模拟'}).click();
    await page.keyboard.press('ArrowRight');
    assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='ch05-p021-1'),'Normal next-slide navigation');
    await page.goto(url+'?print-pdf');
    await page.waitForFunction(()=>Reveal?.isReady() && Reveal.getSlides().length>0 && document.querySelectorAll('.pdf-page').length===Reveal.getSlides().length);
    await page.evaluate(()=>document.fonts.ready);
    assert(await page.evaluate(()=>{const s=document.getElementById('ch05-p021-demo');return s.querySelector('.slide-content').getBoundingClientRect().bottom<s.querySelector('footer').getBoundingClientRect().top-6;}),'Print layout');
    assert(!errors.length && !network.length,'Offline errors/network: '+JSON.stringify({errors,network}));
    return {channel,parameters:'independent n/m',sampling:'pass',histogramArea:initial.area,coordinates:'pass',keyboard:'pass',cancellation:'pass',offline:true,print:'pass'};
  } finally {await browser.close();}
}
(async()=>{
  const reports=[];
  for(const channel of ['chrome','msedge'])reports.push(await verify(channel));
  fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(reports,null,2));
  console.log(JSON.stringify(reports,null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
