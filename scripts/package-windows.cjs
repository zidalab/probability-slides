// Run via npm run package:windows after building all chapters.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname,'..');
const dist = path.join(root,'dist');
const release = path.join(root,'release');
if (process.platform !== 'win32') throw new Error('Use Windows with the built-in tar.exe.');
const tar = path.join(process.env.SystemRoot,'System32','tar.exe');
const read = name => fs.readFileSync(path.join(dist,name),'utf8');
const catalog = JSON.parse(read('index.html').match(/<script type="application\/json" id="data">(.+?)<\/script>/s)[1]);
const offline = new Set(['index.html']);
for(const deck of catalog) {
  offline.add(deck.file);
  for (const [,media] of read(deck.file).matchAll(/\bsrc="(media\/[^"]+)"/g)) offline.add(media);
}
fs.mkdirSync(release,{recursive:true});
const file = path.join(release,'probability-slides-offline.zip');
execFileSync(tar,['-acf',file,'--',...offline],{cwd:dist,stdio:'inherit'});
const entries = execFileSync(tar,['-tf',file],{encoding:'utf8'}).trimEnd().split(/\r?\n/);
if (entries.length !== offline.size || entries.some(name => !offline.delete(name))) {
  throw new Error('Unexpected offline ZIP contents');
}
console.log('Created '+path.relative(root,file)+' ('+(fs.statSync(file).size/1048576).toFixed(1)+' MiB)');
