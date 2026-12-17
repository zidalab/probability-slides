const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const modules = path.join(ROOT, 'node_modules');
// Don't silently use another project's dependencies if this folder is nested.
const missing = ['markdown-it','yaml','katex','reveal.js'].filter(
  name => !fs.existsSync(path.join(modules,name,'package.json'))
);
if (Number(process.versions.node.split('.')[0]) < 20 || missing.length) {
  console.error('ERROR: 需要 Node.js 20+ 及本项目的依赖。请双击 install.bat 或在项目目录运行 npm ci --omit=dev。');
  process.exit(2);
}
const MarkdownIt = require('markdown-it');
const YAML = require('yaml');
const katex = require('katex');
const {renderPlot} = require('./plots.cjs');

const DIST = path.join(ROOT, 'dist');
const TYPES = new Set(['title','section','normal','definition','example','question','summary']);
const COMPONENTS = new Set(['definition','theorem','example','note','question','important','take-home','notes','card','raw','position','columns','column','plot','fragment']);
const LABELS = {definition:'定义',theorem:'定理',example:'例',note:'注意',question:'问题',important:'重点','take-home':'带走的结论'};
const MIME = {'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'};
const md = new MarkdownIt({html:true,typographer:false}).enable('table');
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rel = file => path.relative(ROOT,file).replaceAll('\\','/');
function fail(message) { throw new Error(message); }

function parseYaml(source, location) {
  const document = YAML.parseDocument(source, {uniqueKeys:true});
  if (document.errors.length) fail(`${location}: malformed metadata: ${document.errors[0].message}`);
  const result = document.toJS();
  if (!result || typeof result !== 'object' || Array.isArray(result)) fail(`${location}: metadata must be a YAML mapping`);
  return result;
}

function parseChapter(number) {
  const directory = path.join(ROOT,'content',`chap${String(number).padStart(2,'0')}`);
  return parseDeck(path.join(directory,'config.yaml'),number);
}

function validateOutputName(output, location) {
  if (typeof output !== 'string' || !/^[a-z0-9][a-z0-9_.-]*\.html$/i.test(output)) fail(`${location}: output must be a plain HTML filename, such as Chap2-Review.html`);
  if (output.toLowerCase() === 'index.html') fail(`${location}: index.html is reserved for the course catalog`);
  if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(output)) fail(`${location}: output is a reserved Windows filename`);
  return output;
}

function discoverStandaloneDecks() {
  const directory = path.join(ROOT,'content/decks');
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory,{withFileTypes:true})
    .filter(entry=>entry.isDirectory()).sort((a,b)=>a.name.localeCompare(b.name))
    .map(entry=>parseDeck(path.join(directory,entry.name,'config.yaml')));
}

function parseDeck(configFile, chapterNumber) {
  const directory = path.dirname(configFile);
  if (!fs.existsSync(configFile)) fail(`missing deck configuration: ${rel(configFile)}`);
  const config = parseYaml(read(configFile),rel(configFile));
  const kind = chapterNumber === undefined ? 'standalone' : 'chapter';
  if (typeof config.title !== 'string' || !config.title.trim() || typeof config.course !== 'string' || !config.course.trim()) fail(`${rel(configFile)}: title and course are required`);
  if (kind === 'chapter' && config.chapter !== chapterNumber) fail(`${rel(configFile)}: chapter must be ${chapterNumber}`);
  if (config.chapter !== undefined && (!Number.isInteger(config.chapter) || config.chapter < 1 || config.chapter > 7)) fail(`${rel(configFile)}: optional chapter must be an integer from 1 to 7`);
  const id = kind === 'chapter' ? `chap${chapterNumber}` : config.id;
  if (typeof id !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(id)) fail(`${rel(configFile)}: missing/invalid deck id`);
  if (kind === 'standalone' && /^(?:chap)?0?[1-7]$/.test(id)) fail(`${rel(configFile)}: deck id is reserved for a chapter selector`);
  if (kind === 'standalone' && id !== path.basename(directory)) fail(`${rel(configFile)}: id must match the deck directory name (${path.basename(directory)})`);
  const output = validateOutputName(kind === 'chapter' ? `Chap${chapterNumber}.html` : config.output,rel(configFile));
  if (config.author !== undefined && typeof config.author !== 'string') fail(`${rel(configFile)}: author must be text`);
  if (config.year !== undefined && !Number.isInteger(config.year)) fail(`${rel(configFile)}: year must be an integer`);
  if (!Array.isArray(config.sources) || !config.sources.length) fail(`${rel(configFile)}: sources must list Markdown filenames in presentation order`);
  const slides = [];
  for (const name of config.sources) {
    if (typeof name !== 'string' || !name.endsWith('.md')) fail(`${rel(configFile)}: invalid source filename`);
    const file = localFile(name,configFile,'chapter Markdown');
    const source = read(file).replaceAll('\r\n','\n');
    const chunks = source.split(/^<!-- slide -->[ \t]*$/m);
    if (chunks[0].trim()) fail(`${rel(file)}: expected <!-- slide --> separator before the first slide`);
    let line = chunks[0].split('\n').length;
    for (const chunk of chunks.slice(1)) {
      const match = chunk.trim().match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/);
      if (!match) fail(`${rel(file)}: malformed slide metadata; use --- around YAML`);
      const meta = parseYaml(match[1],rel(file));
      if (typeof meta.id !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(meta.id)) fail(`${rel(file)}: invalid or missing stable slide id`);
      if (typeof meta.title !== 'string' || !meta.title.trim()) fail(`${meta.id}: missing slide title`);
      meta.type ??= 'normal';
      if (!TYPES.has(meta.type)) fail(`${meta.id}: unknown slide type: ${meta.type}`);
      if (meta.vertical !== undefined && typeof meta.vertical !== 'boolean') fail(`${meta.id}: vertical must be true or false`);
      if (meta.layout !== undefined && !['stack','grid','positioned'].includes(meta.layout)) fail(`${meta.id}: layout must be stack, grid or positioned`);
      // Make each ID in the Markdown index link to its slide's source on GitHub.
      slides.push({meta,body:match[2] ?? '',file,number:slides.length+1, line});
      line += chunk.split('\n').length - 1;
    }
  }
  if (!slides.length) fail(`${rel(directory)}: no slides`);
  if (slides[0].meta.vertical) fail(`${slides[0].meta.id}: first slide cannot be vertical`);
  return {id,kind,number:config.chapter,config,slides,output};
}

function localFile(reference, sourceFile, kind) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|[\\/])/i.test(reference)) fail(`${rel(sourceFile)}: ${kind} must use a relative local path: ${reference}`);
  const result = path.resolve(path.dirname(sourceFile),decodeURIComponent(reference));
  if (result !== ROOT && !result.startsWith(ROOT+path.sep)) fail(`${rel(sourceFile)}: ${kind} is outside this project: ${reference}`);
  if (!fs.existsSync(result) || !fs.statSync(result).isFile()) fail(`${rel(sourceFile)} references missing ${kind}: ${rel(result)}`);
  return result;
}

// Protect LaTeX from Markdown escapes, underscores and raw HTML interpretation.
// Code fences and inline code are deliberately left alone.
function renderMarkdown(source, slide) {
  const saved = [];
  const protectedSource = source.replace(/```[^\n]*\n[\s\S]*?```|~~~[^\n]*\n[\s\S]*?~~~|`[^`\n]+`|\$\$[\s\S]*?\$\$|(?<!\\)\$[^$\n]+?\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, match => {
    if (match.startsWith('`') || match.startsWith('~')) return match;
    const display = match.startsWith('$$') || match.startsWith('\\[');
    const size = match.startsWith('$') && !display ? 1 : 2;
    const tex = match.slice(size,-size);
    try { katex.renderToString(tex,{displayMode:display,throwOnError:true,strict:false}); }
    catch (error) { fail(`${slide.meta.id} (${rel(slide.file)}): invalid/unsupported LaTeX: ${error.message}`); }
    const key = `MATHPLACEHOLDER${saved.length}END`;
    saved.push(esc(match));
    return key;
  });
  const tokens = md.parse(protectedSource, {});
  const items = [];
  const marker = /^<!--\s*\.element:\s*class="fragment"\s*-->$/;
  for (const token of tokens) {
    if (token.type === 'list_item_open') items.push(token);
    if (token.type === 'list_item_close') items.pop();
    if (token.type === 'inline') for (const child of token.children || []) {
      if (child.type === 'html_inline' && marker.test(child.content)) {
        if (!items.length) fail(`${slide.meta.id}: element fragment comment belongs on a list item`);
        items.at(-1).attrJoin('class','fragment');
        child.content = '';
      }
    }
  }
  let html = md.renderer.render(tokens, md.options, {});
  html = html.replace(/MATHPLACEHOLDER(\d+)END/g,(_,i)=>saved[Number(i)]);
  return html;
}

function renderBlocks(source, slide) {
  const lines = source.trim().split('\n');
  let output = '', ordinary = [];
  function flush() { if (ordinary.length) { output += renderMarkdown(ordinary.join('\n'),slide); ordinary=[]; } }
  for (let i=0;i<lines.length;i++) {
    const start = lines[i].match(/^:::([\w-]+)(?:\s+(.*))?\s*$/);
    if (!start) {
      if (lines[i].trim() === ':::') fail(`${slide.meta.id}: unmatched component terminator`);
      ordinary.push(lines[i]); continue;
    }
    flush();
    const kind = start[1], label = start[2];
    if (!COMPONENTS.has(kind)) fail(`${slide.meta.id}: unknown component: ${kind}`);
    const inner = []; let depth = 1;
    for (i++;i<lines.length;i++) {
      if (/^:::[\w-]+/.test(lines[i])) depth++;
      if (lines[i].trim()===':::') depth--;
      if (!depth) break;
      inner.push(lines[i]);
    }
    if (depth) fail(`${slide.meta.id}: unclosed :::${kind}`);
    if (kind==='plot') {
      output += renderPlot(parseYaml(inner.join('\n'),slide.meta.id+' plot'));
      continue;
    }
    const content = kind==='raw' ? renderMarkdown(inner.join('\n'),slide) : renderBlocks(inner.join('\n'),slide);
    if (kind==='notes') output += `<aside class="notes">${content}</aside>`;
    else if (kind==='raw') output += content;
    else if (kind==='fragment') {
      if (label !== undefined && !/^(?:0|[1-9]\d*)$/.test(label)) fail(`${slide.meta.id}: fragment index must be a non-negative integer`);
      output += `<div class="fragment"${label === undefined ? '' : ` data-fragment-index="${label}"`}>${content}</div>`;
    }
    else if (kind==='columns' || kind==='column') output += `<div class="${kind}">${content}</div>`;
    else if (kind==='position') {
      const coordinates = (label || '').trim().split(/\s+/).map(Number);
      if (coordinates.length!==5 || coordinates.some(n=>!Number.isFinite(n)) || coordinates.slice(0,4).some(n=>n<0 || n>100) || coordinates[4]<8 || coordinates[4]>100) fail(`${slide.meta.id}: position requires x y width height percentages and font size (8..100)`);
      const [x,y,width,height,size] = coordinates;
      output += `<div class="position-block" style="left:${x}%;top:${y}%;width:${width}%;height:${height}%;font-size:${size}px"><div class="position-content">${content}</div></div>`;
    }
    else output += `<div class="component component-${kind} ${kind}"><div class="component-label label">${esc(label || LABELS[kind] || '')}</div>${content}</div>`;
  }
  flush();
  return output;
}

function renderSlide(slide, chapter) {
  // A legacy-compatible step marker: first block is visible; later blocks fragment.
  const source = slide.body.replace(/^@diagram\s+([\w-]+)\s*$/gm,'![$1 示意图](images/$1.svg)');
  const steps = source.split(/^<!-- fragment -->\s*$/m).filter(x=>x.trim());
  let body = steps.map((step,i) => {
    const html = renderBlocks(step,slide);
    return i ? `<div class="fragment">${html}</div>` : html;
  }).join('\n');
  body = bundleAssets(body,slide);
  const {meta} = slide;
  return `<section class="slide" id="${meta.id}" data-type="${meta.type}" data-chapter="${chapter.number ?? 'standalone'}" data-kind="${chapter.kind}" data-deck="${chapter.id}" data-source="${esc(rel(slide.file))}">
<div class="chapter-label">${esc(chapter.config.course)}${chapter.number ? ` · 第${chapter.number}章` : ''} · ${esc(chapter.config.title)}</div>
<h2>${esc(meta.title)}</h2>
<div class="slide-content ${meta.layout==='grid'?'grid':meta.layout==='positioned'?'positioned':''}">${body}</div>
<footer class="slide-footer"><span>${esc(chapter.config.author || '')} · ${esc(chapter.config.year || '')}</span><span>${meta.original && chapter.kind === 'chapter' && chapter.number === 3 ? '原课件 '+esc(meta.original)+' 页':''}</span></footer>
</section>`;
}

function embedFile(file) {
  const mime = MIME[path.extname(file).toLowerCase()];
  if (!mime) fail(`unsupported embedded asset: ${rel(file)}`);
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
}

function bundleAssets(html, slide) {
  html = html.replace(/<img\b([^>]*?)\bsrc="([^"]+)"([^>]*?)>/gi,(tag,before,src,after)=>{
    const file = localFile(src.replaceAll('&amp;','&'),slide.file,`image (${slide.meta.id})`);
    if (path.extname(file).toLowerCase()==='.svg') {
      let svg = read(file).replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>/g,'');
      if (/<script\b/i.test(svg)) fail(`${slide.meta.id}: SVG contains a script: ${rel(file)}`);
      const references = [...svg.matchAll(/\b(?:href|src)=["']([^"']*)["']|url\(([^)]*)\)/gi)];
      for (const match of references) {
        const reference = (match[1] ?? match[2]).trim().replace(/^["']|["']$/g,'');
        if (!reference.startsWith('#') && !reference.startsWith('data:')) fail(`${slide.meta.id}: SVG must not load external resources: ${rel(file)} (${reference})`);
      }
      const alt = tag.match(/\balt="([^"]*)"/i)?.[1] || '';
      const prefix = `${slide.meta.id}-${path.basename(file,'.svg')}`;
      const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
      for (const id of ids) {
        svg = svg.replaceAll(`id="${id}"`,`id="${prefix}-${id}"`)
          .replaceAll(`href="#${id}"`,`href="#${prefix}-${id}"`)
          .replaceAll(`url(#${id})`,`url(#${prefix}-${id})`);
      }
      return svg.replace('<svg ',`<svg role="img" aria-label="${alt}" `);
    }
    return `<img${before}src="${embedFile(file)}"${after}>`;
  });
  html = html.replace(/<(video|audio|source)\b([^>]*?)\bsrc=(["'])(.*?)\3([^>]*)>/gi,(tag,kind,before,quote,src,after)=>{
    const file = localFile(src,slide.file,`video/audio (${slide.meta.id})`);
    const mediaRoot = path.join(ROOT,'media');
    if (!file.startsWith(mediaRoot+path.sep)) fail(`${slide.meta.id}: keep videos/audio inside media/: ${rel(file)}`);
    const target = path.join(DIST,rel(file));
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.copyFileSync(file,target);
    return `<${kind}${before}src="${rel(file)}"${after}>`;
  });
  html = html.replace(/\bposter="([^"]+)"/gi,(_,src)=>`poster="${embedFile(localFile(src,slide.file,'video poster'))}"`);
  // Fail rather than silently creating a deck that requires a server/network.
  if (/<(?:script|iframe|link|object|embed)\b/i.test(html) || /\b(?:src|srcset)=["'](?!data:|media\/)/i.test(html) || /\bstyle=["'][^"']*url\(/i.test(html)) fail(`${slide.meta.id}: unsupported external/raw asset; use Markdown images or media video references`);
  return html;
}

function inlineCss(file) {
  if (/@import\b/i.test(read(file))) fail(`${rel(file)}: CSS @import is unsupported; keep styles in course.css`);
  return read(file).replace(/url\(([^)]+)\)/g,(match,value)=>{
    const reference = value.trim().replace(/^["']|["']$/g,'');
    if (reference.startsWith('data:') || reference.startsWith('#')) return match;
    return `url("${embedFile(localFile(reference,file,'CSS asset'))}")`;
  }).replace(/\/\*[#@] sourceMappingURL=[\s\S]*?\*\//g,'');
}
function script(file) { return read(file).replace(/\/\/[#@] sourceMappingURL=.*$/gm,'').replace(/<\/script/gi,'<\\/script'); }

function buildDeck(chapter, shared) {
  const groups = [];
  for (const slide of chapter.slides) {
    const html = renderSlide(slide,chapter);
    if (slide.meta.vertical) {
      if (!Array.isArray(groups.at(-1))) groups[groups.length-1] = [groups.at(-1)];
      groups.at(-1).push(html);
    } else groups.push(html);
  }
  const slides = groups.map(group=>Array.isArray(group)?`<section>${group.join('\n')}</section>`:group).join('\n');
  const hasCLTDemo = chapter.slides.some(slide => slide.body.includes('data-clt-demo'));
  const interactive = [
    chapter.slides.some(slide => slide.body.includes('data-cdf-region')) ? script(path.join(ROOT,'theme/cdf-region.js')) : '',
    hasCLTDemo ? script(path.join(ROOT,'theme/clt-demo.js')) : ''
  ].join('\n');
  // Keep slide mode on narrow screens so initial #/slide-id links survive startup.
  const init = `Reveal.initialize({width:1280,height:720,margin:0.04,center:false,hash:true,hashOneBasedIndex:false,respondToHashChanges:true,scrollActivationWidth:null,controls:true,progress:true,slideNumber:'c/t',transition:'none',pdfSeparateFragments:false,plugins:[RevealOfflineKaTeX,RevealNotes]});\n${script(path.join(ROOT,'theme/course.js'))}\n${interactive}`;
  const css = shared.css + (hasCLTDemo ? '\n'+inlineCss(path.join(ROOT,'theme/clt-demo.css')) : '');
  const values = {TITLE:esc(chapter.kind === 'chapter' ? `第${chapter.number}章 · ${chapter.config.title}` : chapter.config.title),CSS:css,SLIDES:slides,ENGINE:shared.engine,MATH:shared.math,NOTES:shared.notes,INIT:init};
  const output = shared.template.replace(/\{\{(\w+)\}\}/g,(_,key)=>values[key] ?? fail(`unknown template placeholder: ${key}`)) + shared.licenses;
  if (/cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/i.test(output)) fail(`${chapter.id}: CDN string found in output`);
  const target = path.join(DIST,chapter.output);
  fs.writeFileSync(target+'.tmp',output);
  fs.renameSync(target+'.tmp',target);
  console.log(`Built ${chapter.output}: ${chapter.slides.length} slides, ${(Buffer.byteLength(output)/1024/1024).toFixed(2)} MiB`);
}

function sharedAssets() {
  const nm = path.join(ROOT,'node_modules');
  const fonts = fs.readdirSync(path.join(ROOT,'theme/fonts')).filter(name=>name.endsWith('.css')).sort().map(name=>inlineCss(path.join(ROOT,'theme/fonts',name))).join('\n');
  return {
    licenses: '\n<!--\n' + ['reveal','katex','noto-cjk'].map(name =>
      name + '\n' + read(path.join(ROOT,'vendor',name+'-LICENSE'))
    ).join('\n').replaceAll('-->', '--&gt;') + '\n-->\n',
    template:read(path.join(ROOT,'templates/reveal-template.html')),
    css:[inlineCss(path.join(nm,'reveal.js/dist/reveal.css')),inlineCss(path.join(nm,'katex/dist/katex.min.css')),fonts,inlineCss(path.join(ROOT,'theme/course.css'))].join('\n'),
    engine:script(path.join(nm,'reveal.js/dist/reveal.js')),
    math:[script(path.join(nm,'katex/dist/katex.min.js')),script(path.join(nm,'katex/dist/contrib/auto-render.min.js')),script(path.join(ROOT,'vendor/offline-katex.js'))].join('\n'),
    notes:script(path.join(nm,'reveal.js/plugin/notes/notes.js'))
  };
}

function writeIndex(chapters) {
  let text = '# 幻灯片索引\n\n点击 ID 查看 Markdown 源文件。播放时打开 `dist/index.html`，搜索标题或 ID。此索引由构建器自动生成。\n\n';
  for (const chapter of chapters) {
    text += `## ${path.basename(chapter.output,'.html')} · ${chapter.config.title}\n\n| 页码 | ID（源文件） | 标题 | 本地播放路径 |\n|---|---|---|---|\n`;
    for (const slide of chapter.slides) {
      const source = rel(slide.file).split('/').map(encodeURIComponent).join('/');
      text += `| ${String(slide.number).padStart(3,'0')} | [${slide.meta.id}](${source}#L${slide.line}) | ${slide.meta.title.replaceAll('|','\\|')} | \`dist/${chapter.output}#/${slide.meta.id}\` |\n`;
    }
    text += '\n';
  }
  fs.writeFileSync(path.join(ROOT,'SLIDE_INDEX.md'),text);

  // A fresh single-chapter build should only offer decks that can be opened.
  const catalog = chapters.filter(deck => fs.existsSync(path.join(DIST,deck.output)))
    .map(deck => ({
      chapter: deck.kind === 'chapter' ? deck.number : null,
      title: deck.config.title, file: deck.output,
      slides: deck.slides.map(({meta}) => [meta.id,meta.title])
    }));
  const template = read(path.join(ROOT,'templates/catalog.html'));
  const data = JSON.stringify(catalog).replaceAll('<','\\u003c');
  const page = template.replace('{{CATALOG}}', () => data)
    .replaceAll('{{COURSE}}', () => esc(chapters[0].config.course));
  fs.writeFileSync(path.join(DIST,'index.html'),page);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node scripts/build.cjs [1..7 | chap3 | chap03 | deck-id] [--all] [--clean]\nNo selector / --all builds all chapters and content/decks/ decks.\n--clean removes registered HTML outputs and copied media, then rebuilds all.'); return;
  }
  let selector;
  for (const arg of args) {
    if (arg === '--all' || arg === '--clean') continue;
    if (selector !== undefined || arg.startsWith('-')) fail(`unknown/repeated argument: ${arg}; use --help`);
    selector = arg.toLowerCase();
  }
  if (selector && args.includes('--all')) fail('choose a chapter/deck OR --all');
  if (selector && args.includes('--clean')) fail('--clean rebuilds all decks; omit the selector');
  const chapterMatch = selector?.match(/^(?:chap)?0?([1-7])$/);
  if (chapterMatch) selector = `chap${Number(chapterMatch[1])}`;
  // Validate the complete catalog before writing, including IDs and Windows output collisions.
  const decks = [...Array.from({length:7},(_,i)=>parseChapter(i+1)),...discoverStandaloneDecks()];
  const deckIDs = new Set(), slideIDs = new Set(), outputs = new Set();
  for (const deck of decks) {
    if (deckIDs.has(deck.id)) fail(`duplicate deck ID: ${deck.id}`);
    deckIDs.add(deck.id);
    const outputKey = deck.output.toLowerCase();
    if (outputs.has(outputKey)) fail(`duplicate HTML output: ${deck.output}`);
    outputs.add(outputKey);
    for (const slide of deck.slides) {
      if (slideIDs.has(slide.meta.id)) fail(`duplicate slide ID: ${slide.meta.id} (${rel(slide.file)})`);
      slideIDs.add(slide.meta.id);
    }
  }
  if (selector && !deckIDs.has(selector)) fail(`unknown deck: ${selector}; available: ${[...deckIDs].join(', ')}`);
  fs.mkdirSync(DIST,{recursive:true});
  if (args.includes('--clean')) {
    for (const deck of decks) fs.rmSync(path.join(DIST,deck.output),{force:true});
    fs.rmSync(path.join(DIST,'media'),{recursive:true,force:true});
  }
  const shared = sharedAssets();
  for (const deck of decks) if (!selector || deck.id === selector) buildDeck(deck,shared);
  writeIndex(decks);
  console.log('构建成功。请在浏览器中打开 dist/index.html 或 dist 里的单个课件。');
}
try { main(); }
catch (error) { console.error(`ERROR: ${error.message}`); process.exitCode=1; }
