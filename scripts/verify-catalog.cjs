const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname,'..');
const out = path.join(root,'.build-verification');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  for(const channel of ['chrome','msedge']) {
    const browser = await chromium.launch({channel,headless:true});
    try {
      const page = await browser.newPage({offline:true});
      const errors = [];
      page.on('pageerror',error => errors.push(error.message));
      page.on('request',req => { if (/^https?:/.test(req.url())) errors.push(req.url()); });
      const url = pathToFileURL(path.join(root,'dist/index.html')).href;
      const zip = 'probability-slides-offline.zip';
      const latest = 'https://github.com/zidalab/probability-slides/releases/latest/download/'+zip;
      const bundle = page.getByRole('link',{name:'下载全部离线课件'});
      await page.goto(url);
      const decks = JSON.parse(await page.locator('#data').textContent());
      const input = page.getByRole('searchbox');
      for (const width of [1280,768,375]) {
        await page.setViewportSize({width,height:880});
        assert.equal(await page.locator('.open').count(),decks.length);
        assert.equal(await page.locator('a[download]').count(),0);
        assert.equal(await bundle.getAttribute('href'),latest);
        assert(await bundle.isVisible());
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        if(channel==='chrome') await page.screenshot({path:path.join(out,'catalog-'+width+'.png'),fullPage:true});
        await input.fill('ch3-005');
        assert.equal(await page.locator('.result').count(),1);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        await input.fill('联合分布函数');
        assert(await page.locator('.result').count()>1);
        await input.fill('<no match>');
        assert.equal(await page.locator('.result').count(),0);
        await input.clear();
      }
      await input.fill('ch3-005');
      await page.locator('.result').click();
      await page.waitForFunction(()=>window.Reveal?.isReady() && Reveal.getCurrentSlide().id==='ch3-005');
      // Exercise same-origin downloads without starting a server or accessing the network.
      const base = 'https://example.test/probability-slides/';
      await page.route(base+'*',route=>{
        const name = route.request().url().slice(base.length);
        if (!decks.some(d=>d.file===name) && name!=='index.html') return route.abort();
        return route.fulfill({path:path.join(root,'dist',name),contentType:'text/html; charset=utf-8'});
      });
      await page.goto(base+'index.html');
      assert.equal(await page.locator('a[download]').count(),decks.length);
      // Simulate the GitHub asset response locally. No live repository is required.
      await page.route(latest,route=>route.fulfill({
        contentType:'application/zip',headers:{'Content-Disposition':'attachment; filename="'+zip+'"'},
        body:Buffer.from('PK')
      }));
      const offlineDownload = page.waitForEvent('download');
      await bundle.click();
      assert.equal((await offlineDownload).suggestedFilename(),zip);
      const download = page.waitForEvent('download');
      await page.locator('.download').first().click();
      assert.equal((await download).suggestedFilename(),decks[0].file);
      assert.deepEqual(errors.filter(e=>!e.startsWith(base) && e!==latest),[]);
      console.log('PASS: '+channel+' offline catalog, layout, search, direct slide link and download');
    } finally { await browser.close(); }
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
