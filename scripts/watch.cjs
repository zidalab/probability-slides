'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const inputs = ['content', 'theme', 'templates', 'media', 'vendor'];
let timer;

function build() {
  // One build at a time. Saves during the build are handled on the next event loop turn.
  const result = spawnSync(process.execPath, ['scripts/build.cjs'], {
    cwd: root,
    stdio: 'inherit'
  });
  if (result.error) stop(result.error);
  // build.cjs reserves status 2 for setup failures, which saving a slide cannot fix.
  if (result.status === 2) process.exit(2);
  if (result.status === 0) {
    console.log('已更新 dist 文件夹中的课件。请在浏览器中刷新页面。');
  } else {
    console.error('构建失败。请检查上方提示，修改并保存后会自动重试。');
  }
}

function schedule() {
  // A single editor save can involve several writes and a rename.
  clearTimeout(timer);
  timer = setTimeout(build, 400);
}

function stop(error) {
  console.error('自动构建已停止。' + error.message);
  process.exit(1);
}

try {
  for (const directory of inputs) {
    fs.watch(path.join(root, directory), { recursive: true }, schedule).on('error', stop);
  }
  console.log('正在监听 ' + inputs.join('、') + '。保存后自动构建全部课件，按 Ctrl+C 停止。');
  build();
} catch (error) {
  stop(error);
}
