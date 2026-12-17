// Fast, offline checks for a complete build. Requires no browser or dev dependencies.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const data = read('dist/index.html').match(/<script type="application\/json" id="data">(.+?)<\/script>/s);
assert(data,'Missing catalog data');
const catalog = JSON.parse(data[1]);
const index = read('SLIDE_INDEX.md');
const sourceLines = new Map();
const expected = [...index.matchAll(/\[([\w-]+)\]\(([^)]+)#L(\d+)\)/g)];
for(const [,id,source,line] of expected) {
  if (!sourceLines.has(source)) sourceLines.set(source, read(decodeURIComponent(source)).replace(/^\uFEFF/,'').split(/\r?\n/));
  const lines = sourceLines.get(source);
  assert.equal(lines[line-1].trim(), '<!-- slide -->', 'Bad source link for ' + id);
}
assert.deepEqual(catalog.flatMap(deck => deck.slides.map(([id])=>id)),expected.map(row=>row[1]),
  'Index and catalog disagree. Run npm run build without a selector.');
assert.equal(catalog.filter(d => d.chapter).length,7,'Missing course chapters');
for(const deck of catalog) {
  const html = read('dist/'+deck.file);
  const ids = [...html.matchAll(/<section class="slide" id="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids,deck.slides.map(([id])=>id),deck.file+' slide order');
  assert(!/<(?:script|img|audio|video|source)\b[^>]*\bsrc=["'](?:https?:)?\/\//i.test(html),deck.file+' needs the network');
  for (const [,media] of html.matchAll(/\bsrc="(media\/[^"]+)"/g)) {
    assert(fs.existsSync(path.join(root,'dist',media)), 'Missing media '+media);
  }
  for(const name of ['reveal','katex','noto-cjk']) assert(html.includes(read('vendor/'+name+'-LICENSE')), 'Missing license '+name);
}
console.log('PASS: '+catalog.length+' decks, '+expected.length+' slide IDs, source links, media and license notices.');
