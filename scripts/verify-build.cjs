/* Integration fixtures live under .build-verification/, never in the authoring sources. */
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const ROOT=path.resolve(__dirname,'..');
const SANDBOX=path.join(ROOT,'.build-verification/sandbox');
fs.mkdirSync(SANDBOX,{recursive:true});
for(const name of ['content','theme','templates','vendor']) fs.cpSync(path.join(ROOT,name),path.join(SANDBOX,name),{recursive:true});
fs.mkdirSync(path.join(SANDBOX,'scripts'),{recursive:true});
for (const file of ['build.cjs','plots.cjs','sampling-plots.cjs']) fs.copyFileSync(path.join(ROOT,'scripts',file),path.join(SANDBOX,'scripts',file));
// Build dependencies resolve through the ancestor project; asset paths resolve locally.
if (!fs.existsSync(path.join(SANDBOX,'node_modules'))) fs.symlinkSync(path.join(ROOT,'node_modules'),path.join(SANDBOX,'node_modules'),'junction');
const source=path.join(SANDBOX,'content/chap01/slides.md');
const original=fs.readFileSync(path.join(ROOT,'scripts/fixtures/chapter-fixture.md'),'utf8');
fs.writeFileSync(source,original);
fs.writeFileSync(path.join(SANDBOX,'content/chap01/config.yaml'),'chapter: 1\ntitle: 构建验证\ncourse: 概率论与数理统计\nyear: 2026\nsources: [slides.md]\n');
fs.copyFileSync(path.join(ROOT,'scripts/fixtures/pipeline.svg'),path.join(SANDBOX,'content/chap01/images/pipeline.svg'));
const report=[];
function assert(value,message) { if(!value) throw Error(message); }
function build(args=[]) {
  return spawnSync(process.execPath,[path.join(SANDBOX,'scripts/build.cjs'),...args],{cwd:SANDBOX,encoding:'utf8'});
}
function expectFailure(label,text,pattern) {
  fs.writeFileSync(source,text);
  const result=build(['1']);
  assert(result.status===1 && pattern.test(result.stderr),label+': '+result.stderr);
  report.push({check:label,result:'pass'});
  fs.writeFileSync(source,original);
}
(async()=>{
  expectFailure('duplicate slide ID',original.replace('ch01-placeholder','ch01-cover'),/duplicate slide ID/);
  expectFailure('malformed YAML',original.replace('type: normal','type: [oops'),/malformed metadata/);
  expectFailure('missing image',original+'\n![missing](images/missing.png)\n',/missing image/);
  expectFailure('missing video',original+'\n<video controls src="../../media/videos/missing.mp4"></video>\n',/missing video/);
  expectFailure('remote asset forbidden',original+'\n![remote](https://example.com/a.png)\n',/relative local path/);
  fs.writeFileSync(path.join(SANDBOX,'content/chap01/images/external.svg'),'<svg xmlns="http://www.w3.org/2000/svg"><image href="missing.png"/></svg>');
  expectFailure('SVG external dependency forbidden',original+'\n![external SVG](images/external.svg)\n',/SVG must not load external resources/);
  expectFailure('unsupported formula',original+'\n$\\ThisCommandDoesNotExist{x}$\n',/invalid\/unsupported LaTeX/);
  expectFailure('unclosed component',original+'\n:::note\nNot closed\n',/unclosed/);
  expectFailure('invalid plot parameters',original+'\n:::plot\nkind: normal\nseries: [[0, -1]]\n:::\n',/sigma must be positive/);
  const symbolicNormal = require('./plots.cjs').renderPlot({kind:'normal-symbolic'});
  assert(symbolicNormal.includes('μ = E(X)') && !symbolicNormal.includes('μ=0, σ=1'), 'symbolic normal curve preserves unspecified parameters');
  assert((symbolicNormal.match(/stroke-dasharray=/g)||[]).length === 1, 'symbolic normal curve marks only the mean');
  report.push({check:'symbolic normal curve with mean marker',result:'pass'});
  const discreteCDF = require('./plots.cjs').renderPlot({kind:'discrete-cdf',values:[0,1],probabilities:[.5,.5],x:[-.6,1.6]});
  const steps=[...discreteCDF.matchAll(/<line x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)" stroke="#007a78" stroke-width="5"/g)].map(match=>match.slice(1).map(Number));
  assert(steps.length===3 && steps.every(step=>step[1]===step[3]),'Discrete CDF has exact horizontal plateaus');
  assert(Math.abs(steps[1][1]-(steps[0][1]+steps[2][1])/2)<1e-9,'CDF cumulative probabilities 0, 1/2, 1');
  const dots=[...discreteCDF.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="8" fill="([^"]+)"/g)].map(match=>({x:Number(match[1]),y:Number(match[2]),fill:match[3]})).filter(dot=>dot.y<=steps[0][1]);
  assert(dots.length===4 && [0,1].every(i=>dots.some(dot=>dot.x===steps[i][2]&&dot.y===steps[i][1]&&dot.fill==='#fff') && dots.some(dot=>dot.x===steps[i][2]&&dot.y===steps[i+1][1]&&dot.fill==='#007a78')),'Right-continuous CDF: lower open and upper filled endpoints');
  report.push({check:'exact discrete CDF plateaus and right-continuous endpoints',result:'pass'});
  expectFailure('invalid discrete CDF probabilities',original+'\n:::plot\nkind: discrete-cdf\nvalues: [0, 1]\nprobabilities: [0.2, 0.2]\nx: [-1, 2]\n:::\n',/probabilities must sum to 1/);

  expectFailure('invalid dice sum',original+'\n:::plot\nkind: dice-sum\nn: 0\n:::\n',/dice-sum n must be/);
  expectFailure('invalid plot label size',original+'\n:::plot\nkind: compare-normal\nseries: [[500, 0.01]]\nlabelSize: 0\n:::\n',/labelSize must be/);
  const {diceSumProbabilities} = require('./plots.cjs');
  for(const n of [1,2,10,100]) {
    const probabilities = diceSumProbabilities(n);
    const sum=probabilities.reduce((a,p)=>a+p,0);
    const mean=probabilities.reduce((a,p,k)=>a+k*p,0);
    const variance=probabilities.reduce((a,p,k)=>a+(k-mean)**2*p,0);
    assert(Math.abs(sum-1)<1e-12 && Math.abs(mean-3.5*n)<1e-10 && Math.abs(variance-35*n/12)<1e-9,'dice sum probability mass and moments: '+n);
  }
  const twoDice=diceSumProbabilities(2);
  assert(Math.abs(twoDice[2]-1/36)<1e-14 && Math.abs(twoDice[7]-1/6)<1e-14 && Math.abs(twoDice[12]-1/36)<1e-14,'two-dice triangular distribution');
  report.push({check:'exact dice sum distributions for 1/2/10/100 rolls',result:'pass'});
  expectFailure('invalid fragment index',original+'\n:::fragment -1\nStep\n:::\n',/fragment index must be/);
  const config=path.join(SANDBOX,'content/chap01/config.yaml');
  const configText=fs.readFileSync(config,'utf8');
  fs.writeFileSync(config,configText.replace('slides.md','absent.md'));
  const missing=build(['1']);
  assert(missing.status===1 && /missing chapter Markdown/.test(missing.stderr),'missing Markdown check');
  report.push({check:'missing Markdown',result:'pass'});
  fs.writeFileSync(config,configText);
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const page=await browser.newPage();
  const assets=await page.evaluate(async()=>{
    const canvas=document.createElement('canvas');canvas.width=160;canvas.height=90;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#007a78';ctx.fillRect(0,0,160,90);
    const images=Object.fromEntries(['image/png','image/jpeg','image/webp'].map(type=>[type,canvas.toDataURL(type).split(',')[1]]));
    const mime=['video/mp4;codecs=avc1.42001E','video/webm;codecs=vp8'].find(type=>MediaRecorder.isTypeSupported(type));
    const chunks=[];
    const recorder=new MediaRecorder(canvas.captureStream(10),{mimeType:mime});
    const ended=new Promise(resolve=>recorder.onstop=resolve);
    recorder.ondataavailable=event=>chunks.push(event.data);
    recorder.start();
    let frame=0;const animation=setInterval(()=>{ctx.fillStyle=++frame%2?'#007a78':'#152d3b';ctx.fillRect(0,0,160,90);},100);
    await new Promise(resolve=>setTimeout(resolve,900));clearInterval(animation);recorder.stop();await ended;
    const blob=new Blob(chunks,{type:mime});
    const data=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(blob);});
    return {images,video:data,extension:mime.startsWith('video/mp4')?'mp4':'webm'};
  });
  const images=path.join(SANDBOX,'content/chap01/images');
  for(const [mime,data] of Object.entries(assets.images)) fs.writeFileSync(path.join(images,'check.'+({'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[mime])),Buffer.from(data,'base64'));
  const media=path.join(SANDBOX,'media/videos');fs.mkdirSync(media,{recursive:true});
  fs.writeFileSync(path.join(media,'check.'+assets.extension),Buffer.from(assets.video,'base64'));
  const fixture=original+`\n<!-- slide -->\n---\nid: test-assets\ntitle: Asset fixture\n---\n\n![PNG](images/check.png)\n![JPEG](images/check.jpg)\n![WebP](images/check.webp)\n\n<video controls src="../../media/videos/check.${assets.extension}"></video>\n\n<!-- slide -->\n---\nid: test-vertical\ntitle: Vertical fixture\nvertical: true\n---\n\n- Visible ordinary item\n- Fragment item <!-- .element: class="fragment" -->\n\n$$\nf_X(x)=\\frac{1}{\\sqrt{2\\pi}\\sigma}\\exp\\left[-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right]\n$$\n`;
  fs.writeFileSync(source,fixture+'\n:::columns\n:::column\nEditable left column\n:::note\nVisible context\n:::fragment 1\nNested teaching step\n:::\n:::\n:::\n:::column\n:::plot\nkind: poisson\nlambdas: [2]\nx: [0, 10]\n:::\n:::\n:::\n');
  const result=build(['--clean']);assert(result.status===0,result.stderr);
  const html=fs.readFileSync(path.join(SANDBOX,'dist/Chap1.html'),'utf8');
  for(const mime of ['image/png','image/jpeg','image/webp']) assert(html.includes('data:'+mime+';base64,'),mime+' embed');
  assert(html.includes('class="course-plot') && html.includes('class="columns"'),'native plot and semantic columns');
  assert(html.includes('class="fragment" data-fragment-index="1"'),'nested component fragment index');
  assert(html.includes('src="media/videos/check.'+assets.extension+'"'),'video relative reference');
  assert(fs.existsSync(path.join(SANDBOX,'dist/media/videos/check.'+assets.extension)),'video copy');
  const detached=path.join(ROOT,'.build-verification/detached');fs.mkdirSync(detached,{recursive:true});
  fs.copyFileSync(path.join(SANDBOX,'dist/Chap1.html'),path.join(detached,'Chap1.html'));
  fs.cpSync(path.join(SANDBOX,'dist/media'),path.join(detached,'media'),{recursive:true});
  await page.context().setOffline(true);
  const errors=[], network=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{if(/^https?:/.test(request.url()))network.push(request.url());});
  const url=pathToFileURL(path.join(detached,'Chap1.html')).href;
  await page.goto(url+'#/test-assets');
  await page.waitForFunction(()=>Reveal.isReady() && Reveal.getCurrentSlide().id==='test-assets');
  await page.locator('video').evaluate(video=>video.play());
  await page.waitForFunction(()=>document.querySelector('video').currentTime>0.05);
  assert(await page.locator('img').evaluateAll(images=>images.every(image=>image.complete&&image.naturalWidth>0)),'offline raster decode');
  await page.keyboard.press('ArrowDown');
  assert(await page.evaluate(()=>Reveal.getCurrentSlide().id==='test-vertical'),'vertical navigation');
  assert(await page.locator('#test-vertical li.fragment').count()===1,'only marked list item fragments');
  assert(await page.locator('#test-vertical .katex-display').count()===1,'multiline normal density formula');
  assert(await page.locator('#test-vertical .column .component-note .fragment').count()===1,'fragment nesting preserves columns and notes');
  await page.evaluate(()=>Reveal.navigateFragment(Infinity));
  assert(await page.locator('#test-vertical .component-note .fragment.visible').count()===1,'nested step reveals normally');
  await page.goto(url+'?print-pdf');
  await page.waitForFunction(()=>document.querySelectorAll('.pdf-page').length>=4);
  await page.pdf({path:path.join(ROOT,'.build-verification/print-check.pdf'),printBackground:true});
  assert(!errors.length && !network.length,'detached offline errors/network: '+JSON.stringify({errors,network}));
  report.push({check:'PNG/JPEG/WebP embed and offline decode, inline SVG, detached video playback, vertical slides, multiline math, print/PDF',result:'pass',video:assets.extension});
  await browser.close();
  // The course is editable: compare generated IDs with current authoring sources,
  // rather than requiring Markdown to remain identical to the historical import.
  const chapterDir=path.join(ROOT,'content/chap03');
  const chapterConfig=require('yaml').parse(fs.readFileSync(path.join(chapterDir,'config.yaml'),'utf8'));
  const chapterSources=chapterConfig.sources.map(name=>fs.readFileSync(path.join(chapterDir,name),'utf8').replaceAll('\r\n','\n'));
  const sourceIDs=chapterSources.flatMap(text=>[...text.matchAll(/^id: ([a-z][a-z0-9_-]*)$/gm)].map(match=>match[1]));
  const output=fs.readFileSync(path.join(SANDBOX,'dist/Chap3.html'),'utf8');
  const outputIDs=[...output.matchAll(/<section class="slide" id="([^"]+)"/g)].map(match=>match[1]);
  assert(JSON.stringify(sourceIDs)===JSON.stringify(outputIDs),'Chapter 3 output IDs/order match current Markdown');
  assert(chapterSources.every(text=>!/^<!--\s*fragment\s*-->/m.test(text) && !/^@diagram\s/m.test(text)),'Chapter 3 uses explicit fragments and Markdown images');
  report.push({check:'Chapter 3 current Markdown IDs/order and unified authoring syntax',result:'pass',slides:sourceIDs.length});
  fs.writeFileSync(path.join(ROOT,'.build-verification/build-report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
