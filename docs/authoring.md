# 课件编辑指南

首次使用请先阅读 [安装与构建](../README.md)。下文的路径和命令都以项目根目录为起点。

## 日常使用：修改第三章

1. 在 `SLIDE_INDEX.md` 搜索标题或关键词，找到源文件和 ID。
2. 例如打开 `content/chap03/01-two-dimensional-random-variables.md`。
3. 搜索 `ch3-005`（联合分布函数），修改正文或 LaTeX，保存。
4. 在项目目录运行：

   ```powershell
   node scripts/build.cjs 3
   ```

5. 双击 `dist/Chap3.html`，或在已打开的浏览器里刷新。

也可双击根目录的 `build.bat`，构建全部七章和 `content/decks/` 中的独立演示。构建失败时窗口会显示 `ERROR:` 并停留，便于查看。

## Content 编辑 Cheatsheet

以下是当前构建器支持的写法。示例用于查阅和复制，不会自动写入课程；新增页面时请换成自己的唯一 ID。

### 常用操作

| 想做什么 | 操作 |
|---|---|
| 找到一页 | 在 `SLIDE_INDEX.md` 搜索标题、关键词或 ID，打开对应 Markdown |
| 修改一页 | 修改该页正文；标题改 metadata 的 `title` |
| 增加一页 | 复制下面的完整页面模板，修改 `id` 和 `title` |
| 删除或移动一页 | 操作整个 `<!-- slide -->` 区块，包含 metadata、正文和 notes |
| 调整文件播放顺序 | 修改该章 `config.yaml` 的 `sources` 列表 |
| 统一外观 | 修改 `theme/course.css`，然后重建全部课件 |
| 只重建一章 | `node scripts/build.cjs 3`；数字可以换成 `1`–`7` |
| 只重建独立演示 | `node scripts/build.cjs chap2-review` |
| 重建全部 | `node scripts/build.cjs`，或双击 `build.bat`；包含七章及所有独立演示 |

### 一张完整页面：题干先显示，解答再出现

```md
<!-- slide -->
---
id: ch03-new-example
title: 示例标题
type: normal
---

:::example 例
这里写题干、已知条件和需要求解的问题，可使用 $X$ 和 **重点文字**。
:::

:::fragment
**解**

这里写第一步分析或公式。
:::

:::fragment
:::important 结论
这里写最终结果。
:::
:::

:::notes
这里写讲者提醒，学生在普通播放中看不到。
:::
```

`<!-- slide -->` 分隔页面；两行 `---` 包围该页 YAML。`title` 自动成为页标题，不必在正文重复写 `## 示例标题`。章节、作者、年份由 `config.yaml` 提供。

| 页面 metadata | 用法 |
|---|---|
| `id` | 必填，全课程唯一；小写字母开头，后续可含小写字母、数字、`-`、`_` |
| `title` | 必填；含冒号等 YAML 特殊字符时用引号，如 `title: "例: 条件概率"` |
| `type` | 可选，默认 `normal`；支持 `title / section / normal / definition / example / question / summary` |
| `vertical: true` | 可选，将本页放在前一水平页下面；第一张不能使用 |
| `original` | 已迁移页面的原 PPT 页码记录，便于溯源；新写页面无需填写 |

已有 ID 不随页序改变。直接定位示例：`Chap3.html#/ch3-005`。同章内部链接可写 `[跳到联合分布函数](#/ch3-005)`；跨章链接可写 `[第三章](Chap3.html#/ch3-005)`，发布时要同时携带目标 HTML。

### 文字、卡片与小标题

正文中用 `**解**`、`**证明**`、`**关键条件**` 加粗；页内小标题使用 `### 小标题`。题干推荐 `:::example`，定义与结论按含义选择卡片。

```md
:::definition 定义名称
这里写定义。
:::

:::note 提醒
这里写注意事项。
:::
```

| 组件 | 默认标签 |
|---|---|
| `:::definition` | 定义 |
| `:::theorem` | 定理 |
| `:::example` | 例 |
| `:::note` | 注意 |
| `:::question` | 问题 |
| `:::important` | 重点 |
| `:::take-home` | 带走的结论 |
| `:::notes` | 讲者备注，仅讲者窗口显示 |

每个组件都以独立一行 `:::` 结束，开始行后可写自定义标签。`type: example` 控制整页语义外观；`:::example` 为页内题干添加背景卡片，可以配合使用。

### 分步显示与指定顺序

`:::fragment` 可以包住文字、公式、卡片或图形，也可以放在 `:::column` 内。未包住的内容一开始就显示；默认按源码顺序出现。

```md
:::fragment 0
第一步。
:::

:::fragment 1
第二步左侧内容。
:::

:::fragment 1
第二步同时出现的另一块内容。
:::
```

数字从 `0` 起，必须是非负整数；相同数字同时出现。双栏中需要交替讲解时，给各块明确指定数字。列表也可逐项显示：

```md
- 第一条 <!-- .element: class="fragment" -->
- 第二条 <!-- .element: class="fragment" -->
```

按 Space、右方向键或右下角前进箭头显示下一步；正文区域普通鼠标点击不会自动前进。讲者备注放在 fragment 外。打印时一次显示全部步骤。

### 数学公式与表格

行内公式用 `$...$`；独立公式用单独两行 `$$` 包围。多行推导使用 `aligned`，`&` 表示对齐位置，`\\` 换行；不要把公式写成截图。

```md
$X\sim N(\mu,\sigma^2)$

$$
\begin{aligned}
P(A\mid B)&=\frac{P(A\cap B)}{P(B)} \\
P(A\cap B)&=P(B)P(A\mid B)
\end{aligned}
$$
```

普通表格可用 Markdown；分布律等以数学为主的表格推荐 LaTeX `array`。公式中的条件符号可写 `\mid`。

```md
| 分布 | 均值 | 方差 |
|---|---|---|
| Poisson | $\lambda$ | $\lambda$ |

$$
\begin{array}{c|ccc}
X & 0 & 1 & 2 \\
\hline
p_k & 1/4 & 1/2 & 1/4
\end{array}
$$
```

公式不需要额外转义反斜杠或下划线。构建时检查 KaTeX 兼容性；长公式可用 `aligned` 拆行，内容过密时拆页，保持共享字号。

### 双栏排版

```md
:::columns
:::column
### 条件与模型
这里写文字、题干或定义。
:::
:::column
### 推导与结论
:::fragment
**解**：这里写公式或结果。
:::
:::
:::
```

外层 `columns`、每个 `column` 和内部 `fragment` 都各自闭合。新页优先使用语义双栏，不必写坐标或每块字号。

### 图片、视频与绘图

先把图片文件放入该章 `images/`，再写正常引用；路径相对于当前 Markdown 文件：

```md
![示意图](images/example.svg)
```

PNG/JPEG/WebP/GIF 自动嵌入，SVG 自动内联。删掉图片文件时也删掉对应引用；图片里的公式或表格改用上面的 LaTeX。构建不会自动删除未引用的源图片。

视频放入项目根目录的 `media/videos/`；当 Markdown 位于 `content/chapNN/` 时写：

```html
<video controls src="../../media/videos/demo.mp4"></video>
```

视频复制到 `dist/media/videos/`，无需手工改写输出路径。发布时连同对应 HTML 一起发送，保留目录关系。

分布曲线可用参数块，构建时绘制为内联 SVG，无需截图：

```md
:::plot
kind: normal
series: [[0, 1], [0, 2]]
x: [-6, 6]
:::

:::plot
kind: poisson
lambdas: [2, 6]
x: [0, 16]
panels: true
:::
```

正态 `series` 每组是 `[均值, 标准差]`，不是方差；`x` 指定显示范围。泊松 `panels: true` 分成小图并自动选横轴范围，省略或设为 `false` 时使用 `x`。原稿未指定正态参数时可用 `kind: normal-symbolic`。

离散 CDF 阶梯图支持 `kind: discrete-cdf`，使用严格递增的 `values` 与对应 `probabilities` 数组（总和为 1），`x` 要覆盖所有取值且向两端延伸；空心/实心点标明左极限与实际函数值。

更多绘图参数见下方第二、五、六章说明及 `scripts/plots.cjs`、`scripts/sampling-plots.cjs`。仅支持已有 `kind`，不是任意表达式绘图器。

### 修改后快速检查

保存 Markdown → `node scripts/build.cjs 章号` → 刷新对应 `dist/ChapN.html`。查看公式、图片和全部 fragment 展开后的页面边界；需要时按 `Esc` 检查整体页序。有错误时按 `ERROR:` 中的 ID 和路径返回源文件修改。


## 安装与构建

Windows 用户首次双击 `install.bat`。其他平台安装 Node.js 20+ 和 npm，运行 `npm ci --omit=dev`，再运行 `npm run build`。开发验收需要 Playwright，请改用完整的 `npm ci`。

不需要 Python、LaTeX 或 Web 服务器。输出的 `dist/index.html` 可按标题或 ID 搜索，直接打开 `dist/Chap3.html` 也能独立播放。

`content/`、`media/`、`theme/`、`templates/`、构建脚本和依赖锁定文件是真正的源文件。`dist/` 和 `SLIDE_INDEX.md` 可以重新生成。`.build-verification/` 是测试生成物，被 Git 忽略。

## 构建命令

```powershell
node scripts/build.cjs                  # 全部七章及 content/decks/ 中的独立演示
node scripts/build.cjs 1                # 仅重建第一章 HTML
node scripts/build.cjs 3                # 仅重建第三章 HTML；数字可换成 1–7
node scripts/build.cjs 7                # 仅重建第七章 HTML
node scripts/build.cjs chap2-review     # 仅重建第二章复习课
node scripts/build.cjs chap3            # 第三章的别名
node scripts/build.cjs chap03           # 同上
node scripts/build.cjs --all            # 七章及所有独立演示
node scripts/build.cjs --clean          # 清除已配置的 HTML 和复制的媒体，再重建全部
node scripts/build.cjs --help
```

单章或专题构建会校验所有配置、ID 和输出名，重写所选 HTML，并更新目录与索引。修改多章、主题或共享模板后请完整构建，以免其他 HTML 保留旧内容。

## 章节配置

每章 `config.yaml` 统一管理课程信息和文件顺序：

```yaml
chapter: 3
title: 多维随机变量及其分布
course: 概率论与数理统计
year: 2026
author: Zida Li
sources:
  - 00-introduction.md
  - 01-two-dimensional-random-variables.md
  - 02-marginal-distributions.md
  - 03-conditional-distributions.md
  - 04-independent-random-variables.md
  - 05-summary-and-exercises.md
```

要拆分一个大的 Markdown，新增文件并在 `sources` 中按播放顺序列出。不需要在每张 slide 重复章节 metadata。作者和年份可以直接在各章配置中修改。

## 新建独立演示与复习课

`content/decks/` 每个子目录代表一套独立演示，构建器自动发现，不需要修改代码或登记列表。第二章复习课的源文件为 [slides.md](../content/decks/chap2-review/slides.md)，配置为 [config.yaml](../content/decks/chap2-review/config.yaml)，输出为 `dist/Chap2-Review.html`。

```powershell
node scripts/build.cjs chap2-review
```

本次复习共 34 页，重点再讲随机变量、分布律、CDF、概率密度、常用模型、正态标准化和函数分布。短问题与分步答案供课堂讨论；讲者备注记录原章对应位置和教学提示。新复习课沿用本章参数约定，原正式章节继续单独维护。

第三章复习课共 33 页，围绕联合、边缘、条件与独立性，复用取球、曲线区域、圆域、射击等原课例题，加入概念对比与分步问答。源文件为 [slides.md](../content/decks/chap3-review/slides.md)，配置为 [config.yaml](../content/decks/chap3-review/config.yaml)，输出为 `dist/Chap3-Review.html`。讲者备注标明原课 ID 和教学提示。

```powershell
node scripts/build.cjs chap3-review
```

第四章复习课共 18 页，重点复习期望、方差、协方差和相关系数的定义与适用条件。课件用两点分布对照和零相关反例辅助讲解。Markdown 源文件和配置位于 [chap4-review](../content/decks/chap4-review/)，输出为 `dist/Chap4-Review.html`。

```powershell
node scripts/build.cjs chap4-review
```

制作下一套演示，可复制现成的两页源模板：

```powershell
Copy-Item -LiteralPath templates/deck -Destination content/decks/my-review -Recurse
node scripts/build.cjs my-review
```

复制前选择尚未使用的目录名。随后编辑配置、页面标题和正文；新目录名须与配置 `id` 一致，并为新页面设置全局唯一的 slide ID。配置示例：

```yaml
id: my-review
title: 复习课标题
course: 概率论与数理统计
year: 2026
author: Zida Li
sources:
  - slides.md
output: My-Review.html
```

`chapter: 2` 可以额外指定关联章节，也可以省略。`output` 必须是普通 HTML 文件名，不能包含目录或绝对路径，并且不能与其他输出重名。Windows 上大小写不同的同名文件也会报错。`sources` 可以列出多份 Markdown，顺序即播放顺序。

复用原第二章图片时，相对于 `content/decks/chap2-review/slides.md` 写 `../../chap02/images/图片.svg`；本演示自己的图片放入 `images/`。根目录视频使用 `../../../media/videos/demo.mp4`。打包策略与正式章节相同：图片、字体、CSS、Reveal 和 KaTeX 内嵌，视频保留相对文件。

独立演示沿用共享主题和 28px 正文，不自动缩小某页字体。内容过密时调整双栏或拆页。单独构建只更新所选 HTML；`node scripts/build.cjs`、`--all`、双击 `build.bat` 构建整个项目。`--clean` 清理并重建配置中登记的 HTML 和复制媒体，不清理其他未登记的 `dist/` 文件。删除独立演示目录后，若不再需要对应旧 HTML，可手动删除该生成物。

## 添加、删除、移动 slide

统一使用 `<!-- slide -->` 分隔 slide；`---` 专门包围 YAML metadata，不作 slide 分隔符，因此不会与公式或 front matter 混淆。

新增时复制这个完整区块到目标位置：

```md
<!-- slide -->
---
id: ch03-joint-cdf-review
title: 联合分布函数复习
type: normal
---

这里写正文，标题会自动显示。

:::note
这里写提示。
:::
```

ID 必须以小写字母开头，只使用小写字母、数字、连字符或下划线，并在全课程唯一。推荐使用语义 ID，如 `ch03-joint-cdf-review`。已有 `ch3-005` 等 ID 是固定标识，**插页、删页、移动时不要重新编号或改 ID**。

删除：删除从该页 `<!-- slide -->` 到下一页分隔符之前的整个区块。

移动：剪切整个区块并粘贴到新位置；跨文件移动后确认目标文件已在 `sources` 中。页数自动重新计算，稳定 ID 保持不变。

直接定位第三章现有联合分布函数页：

```text
Chap3.html#/ch3-005
```

支持 `type: title / section / normal / definition / example / question / summary`。复杂旧页可以用 `layout: grid`，普通页默认 `stack`。将某页 metadata 设为 `vertical: true`，即可成为前一水平页下面的一页，使用上下方向键访问；第一张不能设为 vertical。

## 图片与字体

把图片放在对应章 `images/` 中，按 Markdown 文件所在目录引用：

```md
![泊松分布](images/poisson-distribution.png)
```

PNG、JPEG、WebP、GIF 默认转为 data URI，SVG 直接内联到 HTML，保留向量清晰度。缺少文件会中止构建并显示 slide ID 与路径。SVG 需自行完整，不得引用外部脚本、图片、字体或其他文件；有内部 ID 时构建器会给它们加前缀，减少图间冲突。

第三章的 8 张示意图已从原程序提取为 `content/chap03/images/*.svg`。第三章现已统一使用普通 Markdown 图片引用。构建器仍兼容历史 `@diagram cdf` 简写；新内容请使用 Markdown 图片语法。

字体是从原课件提取的 `LectureSans` 文件，源 CSS 只引用普通字体路径，构建时才内嵌。新增字体可以放在 `theme/fonts/`，在其中的 `.css` 或 `theme/course.css` 写 `@font-face`。原字体字符覆盖范围有限，新增中文可能回退到系统微软雅黑等中文字体。

## 视频

原视频放在项目的 `media/videos/`，例如第三章源文件中：

```html
<video controls src="../../media/videos/demo.mp4"></video>
```

构建会复制到 `dist/media/videos/demo.mp4`，并改写为：

```html
<video controls src="media/videos/demo.mp4"></video>
```

视频不做 Base64，保持原文件。发含视频课件时同时发送 HTML 和 `dist/media/`，保持目录关系。支持 `<video><source src="..."></video>`；音频也遵循相同 media 策略。封面 `poster="images/poster.png"` 会内嵌。删除视频引用后可用 `--clean` 清理旧的复制文件。实际播放仍取决于浏览器对视频编码的支持，MP4/H.264 通常适合 Chrome / Edge。

## LaTeX 与表格

正常写 LaTeX，不需要为 Markdown 额外转义下划线、反斜杠或数学比较符号：

```md
$X\sim N(\mu,\sigma^2)$

$$
f_X(x)=
\frac{1}{\sqrt{2\pi}\sigma}
\exp\left[-\frac{(x-\mu)^2}{2\sigma^2}\right]
$$

| 分布 | 参数 | 均值 | 方差 |
|---|---|---|---|
| Bernoulli | $p$ | $p$ | $p(1-p)$ |
| Poisson | $\lambda$ | $\lambda$ | $\lambda$ |
```

构建器先保护数学片段再交给成熟的 Markdown parser，防止下划线等被改写；公式在表格中同样有效。KaTeX 会在构建时检查每个公式，遇到不支持的命令就明确报错。

选择 **KaTeX 0.16.22**：常用概率统计 LaTeX 能满足，运行库和字体容易完整打包，离线启动快。当前七章公式均通过构建器的兼容性校验；这项检查不替代数学内容校订。KaTeX 不是完整 TeX 系统；以后遇到它不支持的高级命令，可以再评估迁移 MathJax，不会把公式转成难维护的图片或 Base64。

官方 Reveal 的 KaTeX 插件默认动态加载库，会引入 URL 请求。本项目在 `vendor/offline-katex.js` 保留它的渲染生命周期与定界符方案，使用已经内联的 KaTeX / auto-render，省去动态资源加载。导航、fragment、notes、overview、全屏与打印均继续由 Reveal.js 提供。

参考：[Reveal.js 数学插件](https://revealjs.com/math/)、[KaTeX 支持的命令](https://katex.org/docs/supported.html)。

## Fragment / progressive reveal

新写内容推荐使用 `:::fragment`。它可以包住普通正文、公式或完整卡片，并支持嵌套在双栏内：

```md
:::example 例
题干在页面打开时可见。
:::

:::fragment
**解**：先显示第一步。
:::

:::fragment
:::note 结论
再显示最终结果。
:::
:::
```

每个块默认按源码顺序出现；`:::fragment 0`、`:::fragment 1` 可指定顺序，相同数字同时出现。数字必须是非负整数。详见前部 [Cheatsheet](#content-编辑-cheatsheet)。

列表项使用 Reveal 风格的简短标记：

```md
- 第一条 <!-- .element: class="fragment" -->
- 第二条 <!-- .element: class="fragment" -->
- 第三条 <!-- .element: class="fragment" -->
```

构建时直接给对应的 `<li>` 加 `fragment` class。要把一段正文、公式或整个卡片作为一个步骤，构建器也兼容历史标记（第三章当前已统一为 `:::fragment`）：

```md
先显示的内容。

<!-- fragment -->
这段内容在下一步出现。

<!-- fragment -->
:::example
这个卡片再下一步出现。
:::
```

第一块默认可见，后面的块逐步显示。不要把 `<!-- fragment -->` 放进一个组件内部；应放在完整组件之间。

## 可复用组件与讲者备注

```md
:::definition
这里写定义，可使用公式和 **加粗**。
:::

:::theorem 定理名称
这里写定理。
:::

:::example
这里写例题。
:::

:::notes
这里写只给讲者看的提醒，不会显示在正常 slide 上。
:::
```

支持 `definition / theorem / example / note / question / important / take-home`。开始行可附加自定义标签，如 `:::note 提醒`。`:::notes` 转为 Reveal 的 `<aside class="notes">`。使用 `:::fragment` 时，notes 放在 fragment 外，通常放在该页末尾。旧页使用 `<!-- fragment -->` 时，notes 放在第一块正文、旧分隔标记之前，避免被包入某个显示步骤。

第三章还保留 `:::card 标签` 和 `:::raw`。少量原有封面与知识结构布局使用 HTML；第三章所有表格现已统一为可编辑的 LaTeX `array`。普通新增 slide 推荐使用标准 Markdown 表格与语义组件。

## 播放与导出 PDF

双击 HTML，使用 Chrome / Edge：方向键或 Space 前进，左箭头后退，`Esc` 概览，`F` 全屏，`S` 讲者窗口，`B` 黑屏。讲者窗口需要允许浏览器弹窗。URL hash 可直接定位稳定 ID；修改共享 `theme/course.css` 后重建即可统一七章外观。全课程使用 1280×720 的 16:9 slide，浅底、深字、青绿强调色。

PDF：在浏览器地址中给文件追加 `?print-pdf`，例如 `file:///…/dist/Chap3.html?print-pdf`，等待字体与公式完成后按 Ctrl+P，选择“另存为 PDF”，横向、开启背景图形。打印默认每张 slide 一页，不为每个 fragment 另起 PDF 页。自动化验收已经验证第三章的 109 页打印布局；实际打印选项会随浏览器版本变化。

## 打包策略与依赖

| 资源 | 构建结果 |
|---|---|
| Markdown | 构建时解析成 `<section>` 与可读内容 HTML |
| Reveal.js 5.2.1 | 核心 JS / CSS 内联 |
| Reveal 官方 notes 插件 | 内联；讲者窗口自身模板由插件提供 |
| KaTeX 0.16.22 与 auto-render | JS 内联；CSS 与全部数学字体内嵌 |
| markdown-it 14.1.0、yaml 2.8.1 | 仅构建时使用，不放进播放文件 |
| 图片、课程字体 | SVG 内联，其他普通资源 data URI |
| 大型视频、音频 | 复制至 dist/media，使用相对引用 |
| Playwright 1.56.1 | 仅用于开发验收，不影响构建或播放 |

未使用大型 web framework。版本由 `package.json` 和 `package-lock.json` 固定；更新依赖后再做离线验收。运行库许可证在 `vendor/`。

## 验收与错误提示

构建自动检查：章节 Markdown / 配置是否存在、YAML 格式、ID 格式与重复、slide 类型、组件闭合、公式兼容性、图片与视频是否缺失、资源是否使用相对路径，以及禁用的 CDN 字符串。输出目录会自动建立。错误均以 `ERROR:` 开头，命令退出码为非零。

开发者可在已安装 Chrome 和 Edge 的电脑上执行 `npm ci` 和 `npm run build` 后运行：

```powershell
npm run verify
```

`npm run verify` 包含隔离构建夹具与第一、三章的公共浏览器检查：构建错误案例、图片、真实 MP4、vertical、PDF 布局、第三章当前源文件与生成页面的 ID、页序一致性，以及 Chrome / Edge 禁网 `file://` 下的导航、公式、全屏、notes 和控制台。它不会逐页遍历全部七章。报告和截图位于 `.build-verification/`，测试不修改教学源文件。

其他章节或完整逐页布局检查使用对应专项命令：

```powershell
npm run verify:chap1
node scripts/verify-chap2.cjs
node scripts/verify-chap4.cjs
node scripts/verify-chap5.cjs
npm run verify:chap6
npm run verify:chap7
```

独立演示的构建检查使用 `npm run verify:decks`；第二章复习课使用 `npm run verify:review`，或运行 `node scripts/verify-deck.cjs chap2-review --screenshots` 保存所有页面截图。通用命令中的 ID 可以换成其他演示 ID，检查固定字号、公式、图片、导航、离线播放和打印布局。

逐页检查全部 fragment 展开后的内容边界；各章脚本可加 `--screenshots` 保存截图，例如 `node scripts/verify-chap1.cjs --screenshots`。日常改字不必每次运行全部验收，重建并检查受影响页面即可。

## 版本管理

请提交源文件、依赖锁文件和重新生成的 `SLIDE_INDEX.md`。`dist/`、`release/`、`node_modules/` 和临时验收目录由 Git 忽略。发布前请阅读 [发布说明](publishing.md)。

七章已完成现有素材的迁移；第三章所有表格均使用 LaTeX；少量历史封面与知识结构布局仍含 HTML。SVG 必须自包含，CSS 不支持 `@import`，不支持运行时加载远程图片、iframe、脚本、外链样式或 `srcset`。Markdown 保留小量可信 HTML，但它是课程作者源文件，不是面向不可信输入的服务。第三章的历史密集页面仍使用原有适配；第一、二、四、五、六、七章采用统一 28px 正文，不进行逐页内容缩放，较密集的内容拆成续页。新内容也应保持这一排版原则。

新增高级数学命令、复杂媒体或新的浏览器平台时，应按实际需要补充验证。现阶段普通课件是单个 HTML；只有明确引用大型视频/音频的章才需要同时携带 `media/`。

## 第一章：日常修改与构建

第一章严格以 `01-第一章.pptx` 为内容来源，覆盖 174 个原页，整理为 208 个可读页面。没有新增课程题目，也没有擅自校订原稿数学。日常维护六个 Markdown 文件：

| 文件 | 内容 |
|---|---|
| `01-course-introduction.md` | 课程导入、概率论起源、随机现象与随机试验 |
| `02-events.md` | 样本空间、事件关系与运算、原课堂练习 |
| `03-frequency-probability.md` | 频率、概率公理与性质、全部原证明 |
| `04-classical-geometric.md` | 古典概型、计数例题、生日与几何概率 |
| `05-conditional-probability.md` | 条件概率、乘法、全概率、贝叶斯及原例题 |
| `06-independence.md` | 独立性、定理、可靠性、验收与赛制比较 |

例如打开 `content/chap01/04-classical-geometric.md`，搜索 `ch01-p081` 修改无放回摸球例题。保存后运行：

```powershell
node scripts/build.cjs 1
```

双击 `dist/Chap1.html`，或刷新已打开的文件。`Chap1.html#/ch01-p081` 可直接定位该题；原页拆分产生的续页 ID 追加 `-1`、`-2`。

表格、图片中的公式和整页题干已转为文字及 LaTeX。`images/` 中仅保留三幅人物肖像及可编辑 SVG 教学图，集合、会面几何和电路可直接修改 SVG；构建时 SVG 内联、肖像自动嵌入。

原 PPT 中机器质量的后验概率曲线使用可读参数构建，不需要截图或额外绘图库：

```md
:::plot
kind: bayes-posterior
prior: 0.95
good: 0.98
bad: 0.55
n: 30
:::
```

`prior` 是机器良好的先验概率，`good` / `bad` 为机器良好 / 故障时的合格率，`n` 为连续合格件数的最大值。各概率须严格位于 0 与 1 之间，`n` 是 1–1000 的整数。当前参数对应原课件的条件独立模型；曲线在构建时生成 SVG，无运行时网络请求。

例题题干采用背景卡片；`:::fragment` 控制解、证明和结果逐步显示。原备注全部保留。第一章不含视频；普通播放完整依赖只在 HTML 内。原贝叶斯人物页的补充阅读链接仍保留，只有主动点击阅读链接才需联网。

来源、原稿疑点和逐页验收见 `content/chap01/MIGRATION.md`。验证命令为 `npm run verify:chap1`；保存全部页截图：`node scripts/verify-chap1.cjs --screenshots`。工程构建错误、独立视频、vertical slides、speaker view 等公共检查继续使用 `npm run verify`。

## 第二章：日常修改与重新绘图

第二章的五个 Markdown 文件按原五节排列，`content/chap02/config.yaml` 决定顺序。原有 ID `ch02-p001`–`ch02-p151` 保留；例如 `ch02-p121-1` 是查表页拆出的续页。原第 152 页仅有的装饰图片被删除后，该空页也已移除。插入新页时使用新 ID，不重编号已有 ID。原页码保存在 `original` metadata 与讲者备注中，投影标题只显示内容标题。

修改第二章：打开对应 Markdown，搜索标题或 ID，编辑并保存，然后运行：

```powershell
node scripts/build.cjs 2
```

第二章使用普通 Markdown、LaTeX 和语义双栏，已移除 `:::position` 坐标及各块字号。正文统一为 28px，标题和小标题遵循共享主题的层级。Reveal 负责整个画面的屏幕适配；第二章不会自动缩小某页正文来塞入过多内容。增加内容后，若一页过密，请拆成续页。

双栏写法：

```md
:::columns
:::column
### 条件与模型
这里写文字和 $X$。
:::
:::column
### 计算与图形
这里写公式或曲线。
:::
:::
```

分布表与公式均使用可编辑的 LaTeX。例如：

```md
$$
\begin{array}{c|ccc}
X & 0 & 1 & 2 \\
\hline
p_k & 1/4 & 1/2 & 1/4
\end{array}
$$
```

泊松分布与正态分布曲线使用可读的参数块，构建时直接绘成 SVG 并内嵌 HTML，不需要插入曲线截图：

```md
:::plot
kind: poisson
lambdas: [2, 6, 14, 0.6]
x: [0, 24]
panels: true
:::

:::plot
kind: normal
series: [[0, 1], [-1, 2]]
x: [-10, 10]
:::
```

正态图的每组 `series` 数值依次是 `[均值, 标准差]`（第二项为标准差，不是方差）。`x` 是显示范围；`panels: true` 将泊松曲线分成小图，自动选择适合各参数的横轴范围。

已支持的绘图类型：`poisson`、`binomial`（`n` 与 `p`）、`normal`、`normal-symbolic`（原图未指定数值参数时使用）、`normal-cdf`、`compare-poisson`（`n`、`p`、`lam`）、`compare-normal`（`series: [[n, p]]`）、`uniform`（可加 `cdf: true`）、`exponential`（`thetas` 数组，可加 `cdf: true`）、`disk-cdf`（`radius`）、`dice-sum`（`n` 为 1–100 的整数，独立公平六面骰子的和）。均匀分布图采用符号坐标 $a,b$，不为原课件额外指定数值参数。绘图实现集中在 `scripts/plots.cjs`，无需额外依赖。正态分布函数用数值近似绘图；查表页中的数值仍是原照片可见数据的 LaTeX 转录，没有用近似图的数据替换。

已移除你删除图片的 27 处引用，分布表与公式截图已替换。实验流程、设备照片与密度面积示意图仍是普通图片引用；分布曲线现已统一改为 SVG 绘图；现有未引用图片未被删除。原课件中的数学表述继续保留，排版整理不充当数学内容校订。

第二章的自动离线检查：`node scripts/verify-chap2.cjs`。该检查在 Chrome、Edge 中遍历全部源页，检查 ID、公式、图片、绘图、统一字号、溢出、导航及网络请求。加 `--screenshots` 可保存全部页截图至 `.build-verification/chap2/`。


### 第二章的题干卡片与逐步显示

第二章沿用第三章的青绿强调色和浅色卡片。题干用 `:::example`，提示和结论用 `:::note`，重要提示词写成 `**解**`、`**证明**` 等。先显示题干，再分步显示解答；较长题干与推导采用双栏。

```md
:::example 例
设 $X\sim N(0,1)$，求指定区间的概率。
:::

:::fragment
**解**

先把区间概率写成分布函数之差。
:::

:::fragment
这里写计算结果。
:::
```

`:::fragment` 内可写普通 Markdown、公式、卡片或图形，也可放在 `:::column` 内。每个块按源码顺序逐步出现；可选 `:::fragment 0`、`:::fragment 1` 指定步骤，相同数字会同时出现。未标记的内容立即显示。保持 `:::` 成对闭合；不要在一个组件内部使用旧式 `<!-- fragment -->` 分隔符。

播放时按空格、右方向键，或点击右下角的前进箭头：先显示本页下一步，最后一步之后才翻页；左方向键可以退回一步。普通正文区域的鼠标点击不会自动前进。打印/PDF 默认一次显示本页全部内容。

第二章验收会检查题干先显示、解答前进/后退，以及全部 fragment 出现后每页的字号和内容边界。


## 第三章：统一语法与日常修改

第三章的六个 Markdown 文件由 `content/chap03/config.yaml` 按顺序构建，共 109 页。已有 ID（如 `ch3-012`）继续保持稳定；新增页面也请使用唯一 ID。

第三章已将全部旧式 `<!-- fragment -->` 替换为显式 `:::fragment` 区块，保留题干先显示、后续步骤按原顺序出现的效果。示意图使用 `![说明](images/名称.svg)`，普通页面省略默认的 `layout: stack`。`:::card`、`:::note` 等已有组件可继续使用；少量复杂历史布局仍保留在 `:::raw` 中，表格已全部改为 LaTeX `array`。

第三章共 17 个表格均使用 LaTeX `array`，包含联合、边缘和条件分布律；原有数值及标签保留，两个并排表格使用 `:::columns` / `:::column`。分数表使用 `\dfrac` 和 `\def\arraystretch{1.4}`，保持分数清晰并增加行距；分数数据行还可用 `\\[0.65em]` 留出额外间距。`ch3-012` 的联合分布律表格中，行对应 $Y$、列对应 $X$，空白单元格使用 `{}`，避免把空单元格写成 `$$` 干扰后续渲染。编辑方法见前部 Cheatsheet 的公式与表格示例。

保存后运行 `node scripts/build.cjs 3`，刷新 `dist/Chap3.html`。公共验收使用 `npm run verify`，包含该表格的渲染、逐步显示、Chrome / Edge 离线播放和全章布局检查。

## 第四章：日常修改与构建

第四章依据 `04-第四章-完整.pptx` 的实际内容，分为数学期望、方差、协方差及相关系数，以及课堂练习。当前页序和标题以生成的索引为准。来源页码只在 metadata 和讲者备注中出现，标题直接使用主题名称。

| 源文件 | 内容 |
|---|---|
| `content/chap04/01-expectation.md` | 数学期望 |
| `content/chap04/02-variance.md` | 方差 |
| `content/chap04/03-covariance.md` | 协方差及相关系数 |
| `content/chap04/04-exercises.md` | 课堂练习 |

在 `SLIDE_INDEX.md` 找到主题或 ID，在相应 Markdown 中修改，保存后运行：

```powershell
node scripts/build.cjs 4
```

双击 `dist/Chap4.html`，或刷新已打开的页面。可直接定位，例如 `Chap4.html#/ch04-p085` 是协方差与相关系数的定义。删除、移动页面时操作整个 `<!-- slide -->` 区块，保留其他页面的稳定 ID。

第四章与第二章共用统一字号、双栏、例题及定义卡片。题干先显示，解答和推导通过 `:::fragment` 逐步出现。长公式采用可读的 LaTeX 推导；分布表、奖金表、候车表和截图公式均为可编辑 LaTeX。必要示意图仍放在 `content/chap04/images/`，构建时嵌入 HTML。

原正态分布图未给出具体参数，因此采用符号坐标的原生 SVG 曲线，标明均值 $\mu$；不额外指定教学用数值：

```md
:::plot
kind: normal-symbolic
:::
```

自动检查命令是 `node scripts/verify-chap4.cjs`；加 `--screenshots` 保存全部页截图至 `.build-verification/chap4/`。该检查在 Chrome、Edge 的离线 `file://` 页面中检查公式、图片、导航、逐步显示、统一字号和所有内容展开后的页面边界。


## 第五章：日常修改与构建

第五章按原 PPT 分成两个源文件：

| 源文件 | 内容 |
|---|---|
| `content/chap05/01-law-of-large-numbers.md` | 大数定律、依概率收敛及原证明与小结 |
| `content/chap05/02-central-limit-theorem.md` | 中心极限定理、原例题、分布图和骰子演示 |

在 `SLIDE_INDEX.md` 搜索标题或 ID，打开对应文件修改，保存后运行：

```powershell
node scripts/build.cjs 5
```

双击 `dist/Chap5.html`，或刷新已经打开的页面。直接定位示例：`Chap5.html#/ch05-p012` 是辛钦大数定理，`Chap5.html#/ch05-p028` 是船舶波浪冲击例题。

第五章所有公式均可编辑，定理条件和关键计算保持原 PPT 的数学表述。逐步显示使用 `:::fragment`，双栏使用 `:::columns` / `:::column`。原第 27 页分布图已按原参数改为 SVG，投币试验图片自动嵌入 HTML。

“骰子求和：观察分布形状的变化”的下一页现为互动模拟（`ch05-p021-demo`），基于用户提供的 `clt_web_demo.html` 改编。骰子个数 **n** 与整组试验重复次数 **m** 独立调节；可切换总点数和标准化坐标。直方图来自实际骰子抽样，正态曲线使用理论均值和方差。界面与脚本随课件内联，离线可用，无需 Chart.js 或其他在线资源。

之后两页保留精确分布图，按前进键依次比较左右图。绘图源只保留简单参数，例如：

```md
:::plot
kind: dice-sum
n: 10
:::
```

`dice-sum` 的 `n` 表示一组中骰子的个数，使用精确概率卷积，没有重复试验参数 `m` 或随机采样误差。大量骰子的图显示主要概率范围。`compare-normal` 在窄栏中可写 `labelSize: 36`，给坐标文字留出足够边距；外观继续由共享主题管理。

第五章验收命令：`npm run verify:chap5`，涵盖互动模拟与全章播放。单独运行 `node scripts/verify-chap5.cjs --screenshots` 可保存全部页截图到 `.build-verification/chap5/`。互动页面的样式与逻辑分别在 `theme/clt-demo.css` 和 `theme/clt-demo.js`，由构建器按需内联。详细来源、拆分页和原表述记录见 `content/chap05/MIGRATION.md`。


## 第六章：日常修改与构建

第六章按内容分成六个源文件，由 `content/chap06/config.yaml` 的 `sources` 顺序构建：

| 文件 | 内容 |
|---|---|
| `01-random-sample.md` | 总体、个体与简单随机样本 |
| `02-histogram-boxplot.md` | 直方图、分位数、箱线图与原始数据 |
| `03-statistics.md` | 统计量、样本矩、经验分布函数 |
| `04-sampling-distributions.md` | 卡方、t、F 分布与分位点 |
| `05-normal-sampling.md` | 正态总体的抽样分布、证明和例题 |
| `06-tables-and-references.md` | 辛钦定理、9 张原附表及人物资料 |

例如搜索 `ch06-p025` 修改血压例题，或搜索 `ch06-p069` 修改正态样本方差定理。修改后运行：

```powershell
node scripts/build.cjs 6
```

原始 84 个头颅宽度数据和全部附表单元格均保留为 LaTeX；密集附表按行、列拆页，查表链接与“返回”都在本章 HTML 内完成。课件中的公式及表格不需要修改图片。

新增统计绘图使用 `scripts/sampling-plots.cjs`，构建时生成内联 SVG，不增加 npm 依赖。示例：

```md
:::plot
kind: histogram
boundaries: [124.5, 129.5, 134.5, 139.5, 144.5, 149.5, 154.5, 159.5]
counts: [1, 4, 10, 33, 24, 9, 3]
:::

:::plot
kind: boxplot
series:
  - label: 血压
    five: [102, 113.5, 120, 127.5, 150]
:::

:::plot
kind: student-t
series: [2, 9, 25]
normal: true
x: [-4, 4]
:::
```

- `histogram`：`boundaries` 为递增组限，`counts` 为非负整数频数。纵轴为频率除以组距，各矩形面积为该组频率。
- `boxplot`：`five` 依次为最小值、Q₁、中位数、Q₃、最大值。修正图在 `five` 中填写去除疑似异常值后的须端点，并用 `outliers: [55]` 单独标记异常值。构建器不会替您更换四分位数定义。
- `empirical-cdf`：`data` 为样本观察值，`x` 为包含整个样本的显示区间。
- `chi-square`、`student-t`：`series` 为自由度列表；`f-distribution` 为 `series: [[n1, n2]]`。可用 `quantiles` 指定每条曲线的上侧分位点标线。
- `shade: [起点, 终点]` 给第一条密度曲线加尾部阴影。绘图是数值图示，原附表数据仍独立保留。

原课件中少数公式、附表和人物资料存在疑似笔误，此次未擅自数学校订，详见 `content/chap06/MIGRATION.md`。未提供的旧 EXE 演示没有打包进 HTML，现有曲线和查表功能均可离线使用。

验收命令：`npm run verify:chap6`。完整截图可用 `node scripts/verify-chap6.cjs --screenshots` 保存至被 Git 忽略的 `.build-verification/chap6/`。

## 第七章：日常修改与构建

第七章由 `content/chap07/config.yaml` 按顺序读取六个源文件：概览、矩估计、最大似然估计、随堂练习、评选标准和课后题。来源、原稿疑点、拆页和验收结果见 `content/chap07/MIGRATION.md`。

例如编辑 `content/chap07/02-moment-estimation.md`，搜索 `ch07-p013` 修改均匀分布例题；编辑 `04-classroom-exercises.md` 修改练习 9–11。保存后运行：

```powershell
node scripts/build.cjs 7
```

双击 `dist/Chap7.html`，或刷新已经打开的文件。运行 `node scripts/build.cjs` / 双击 `build.bat` 构建全部七章。

本章的公式、表格和原整页练习图片已转成可编辑文字及 LaTeX。例题卡片保持题干可见，`:::fragment` 控制证明、计算和结论依次出现。正文统一字号、长推导拆页，标题不含原 PPT 页码。

0–1 分布例题（`ch07-p021-1` 至 `ch07-p021-5`）用 `kind: bernoulli-likelihood` 根据 `sample` 绘制有序样本的似然曲线。`kind: bernoulli-relative-likelihood` 将 `samples` 中两组样本（1 的频率相同）的似然函数分别除以各自的最大值，在同一张图中标出 `compareAt` 处的相对似然。更换样本时，同步修改相关图形参数、正文、公式和讲者备注。

验收：`npm run verify:chap7`。生成全部页面截图：`node scripts/verify-chap7.cjs --screenshots`。

附件仅提供区间估计概览，没有完整第二节；原稿少数数学式和参数范围存在疑点，已按原文保留并逐项记录在迁移说明中，后续校订请直接修改 Markdown。