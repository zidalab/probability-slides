// Isolated integration checks for standalone-deck catalog and output handling.
const fs=require('node:fs'),path=require('node:path');const {spawnSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'..'),SANDBOX=path.join(ROOT,'.build-verification/decks-sandbox');
fs.mkdirSync(SANDBOX,{recursive:true});fs.mkdirSync(path.join(SANDBOX,'content'),{recursive:true});
for(let n=1;n<=7;n++)fs.cpSync(path.join(ROOT,'content','chap'+String(n).padStart(2,'0')),path.join(SANDBOX,'content','chap'+String(n).padStart(2,'0')),{recursive:true});
for(const folder of ['theme','templates','vendor'])fs.cpSync(path.join(ROOT,folder),path.join(SANDBOX,folder),{recursive:true});
fs.mkdirSync(path.join(SANDBOX,'scripts'),{recursive:true});for(const f of ['build.cjs','plots.cjs','sampling-plots.cjs'])fs.copyFileSync(path.join(ROOT,'scripts',f),path.join(SANDBOX,'scripts',f));
if(!fs.existsSync(path.join(SANDBOX,'node_modules')))fs.symlinkSync(path.join(ROOT,'node_modules'),path.join(SANDBOX,'node_modules'),'junction');
const deck=path.join(SANDBOX,'content/decks/test-review');fs.mkdirSync(deck,{recursive:true});
const config='id: test-review\ntitle: 独立演示\ncourse: 概率论与数理统计\nyear: 2026\nsources: [slides.md]\noutput: Test-Review.html\n';
const source='<!-- slide -->\n---\nid: test-review-cover\ntitle: 复习\n---\n\n$P(A)=1/2$\n\n:::fragment\n:::note\nVisible after one step.\n:::\n:::\n';
fs.writeFileSync(path.join(deck,'config.yaml'),config);fs.writeFileSync(path.join(deck,'slides.md'),source);
function assert(v,m){if(!v)throw Error(m)}
function build(args){return spawnSync(process.execPath,[path.join(SANDBOX,'scripts/build.cjs'),...args],{encoding:'utf8',cwd:SANDBOX})}
function pass(args){const r=build(args);assert(r.status===0,r.stderr);return r}
const report=[];
fs.cpSync(path.join(ROOT,'templates/deck'),path.join(SANDBOX,'content/decks/my-review'),{recursive:true});
pass(['my-review']);
assert(fs.existsSync(path.join(SANDBOX,'dist/My-Review.html')),'Copied source template builds without a chapter');
report.push('reusable source template');
const chapterFile=path.join(SANDBOX,'dist/Chap1.html');
const chapterStamp=fs.existsSync(chapterFile)?fs.statSync(chapterFile).mtimeMs:null;
pass(['test-review']);
assert(fs.existsSync(path.join(SANDBOX,'dist/Test-Review.html')),'Standalone HTML');
assert(chapterStamp===null?!fs.existsSync(chapterFile):fs.statSync(chapterFile).mtimeMs===chapterStamp,'Single deck must not rewrite chapter HTML');
const html=fs.readFileSync(path.join(SANDBOX,'dist/Test-Review.html'),'utf8');
assert(html.includes('data-kind="standalone"')&&!html.includes('第undefined章'),'Optional chapter and generic theme');
assert(fs.readFileSync(path.join(SANDBOX,'SLIDE_INDEX.md'),'utf8').includes('dist/Test-Review.html#/test-review-cover'),'Standalone index link');
report.push('single standalone build, optional chapter, index and output isolation');
for(const [name,bad,pattern]of[
 ['output traversal',config.replace('Test-Review.html','../outside.html'),/plain HTML filename/],
 ['output collision',config.replace('Test-Review.html','chap2.html'),/duplicate HTML output/],
 ['catalog collision',config.replace('Test-Review.html','Index.html'),/reserved for the course catalog/],
 ['mismatched deck ID',config.replace('id: test-review','id: different'),/id must match/],
 ['reserved selector ID',config.replace('id: test-review','id: chap03'),/reserved for a chapter selector/],
 ['bad chapter',config+'chapter: 8\n',/optional chapter/],
 ['missing source',config.replace('slides.md','missing.md'),/missing chapter Markdown/],
 ['reserved output',config.replace('Test-Review.html','CON.html'),/reserved Windows filename/]
]){fs.writeFileSync(path.join(deck,'config.yaml'),bad);const r=build(['test-review']);assert(r.status!==0&&pattern.test(r.stderr),name+': '+r.stderr);report.push(name)}
fs.writeFileSync(path.join(deck,'config.yaml'),config);
fs.writeFileSync(path.join(deck,'slides.md'),source.replace('test-review-cover','ch3-012'));
let r=build(['test-review']);assert(r.status!==0&&/duplicate slide ID/.test(r.stderr),'Global ID duplicate');report.push('global slide ID collision');
fs.writeFileSync(path.join(deck,'slides.md'),source);
r=build(['missing-deck']);assert(r.status!==0&&/unknown deck/.test(r.stderr),'Unknown deck');
r=build(['test-review','--clean']);assert(r.status!==0&&/omit the selector/.test(r.stderr),'Clean selector must fail');
pass(['chap03']);assert(fs.existsSync(path.join(SANDBOX,'dist/Chap3.html')),'Existing chapter aliases');
pass(['--all']);for(let n=1;n<=7;n++)assert(fs.existsSync(path.join(SANDBOX,'dist',`Chap${n}.html`)),'All chapters');
const sentinel=path.join(SANDBOX,'dist/user-kept.txt');fs.writeFileSync(sentinel,'keep');
pass(['--clean']);assert(fs.readFileSync(sentinel,'utf8')==='keep','Clean preserves unregistered files');
report.push('unknown selector, clean safeguards, chapter aliases, --all and --clean');
fs.writeFileSync(path.join(ROOT,'.build-verification/decks-build-report.json'),JSON.stringify(report,null,2));console.log('PASS: '+report.join('; '));
