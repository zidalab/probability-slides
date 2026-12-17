# 概率论与数理统计 · 交互式课件

七章课程和三套复习课，共 956 页。教师可以用 Markdown 修改例题、公式与讲解步骤。学生可以按标题或页面 ID 找到指定内容，也可以离线播放单章课件。

**[在线浏览课件](https://zidalab.github.io/probability-slides/) · [下载全部离线课件](https://github.com/zidalab/probability-slides/releases/latest/download/probability-slides-offline.zip)** · [幻灯片索引](SLIDE_INDEX.md) · [完整编辑指南](docs/authoring.md)

在线目录在 GitHub Pages 部署后可用。离线下载链接在首次正式发布附带离线包的版本后生效，始终指向最新正式版。

![课程目录预览，左侧为七章课程，右侧为三套复习课](docs/catalog.png)

## 只想播放课件

- **在线播放**　打开[课程目录](https://zidalab.github.io/probability-slides/)，选择章节，或搜索标题和页面 ID。
- **离线播放**　在课程目录点击 **下载全部离线课件**，也可以在 [GitHub Releases](https://github.com/zidalab/probability-slides/releases) 中展开相应版本的 **Assets**，下载 `probability-slides-offline.zip`。完整解压后，用 Chrome 或 Edge 打开 `index.html`。无需安装 Node.js、Python 或 LaTeX。

播放时按空格前进，按左箭头后退，按 `Esc` 查看全章，按 `F` 切换全屏，按 `S` 打开讲者窗口。手机建议横屏播放。

## 获取可编辑的源码

在 [GitHub 仓库](https://github.com/zidalab/probability-slides) 选择 **Code → Download ZIP**，将整个压缩包解压到可写的位置。已安装 Git 的用户也可以运行以下命令。

```sh
git clone https://github.com/zidalab/probability-slides.git
cd probability-slides
```

## 在 Windows 上构建课件

1. 首次使用请联网，在含有 `package.json` 的文件夹双击 **`install.bat`**。如果弹出 Node.js 安装向导，保留 npm 和 Add to PATH，按提示完成安装。脚本会继续安装项目依赖并构建全部课件。
2. 打开 **`dist/index.html`** 确认可以播放。每套课件还会生成一个独立的 HTML，例如 `dist/Chap3.html`。
3. 用支持 UTF-8 的文本编辑器修改 `content/` 下的 Markdown，保存后双击 **`build.bat`**。构建完成后刷新浏览器即可看到改动。

| 双击文件 | 用途 |
| --- | --- |
| `install.bat` | 首次安装或修复依赖，随后构建全部课件 |
| `build.bat` | 重新生成整门课程，更新目录和索引 |
| `build-chapter.bat` | 按 1–7 选择章节，按 A、B、C 分别选择第二、三、四章复习课 |
| `watch.bat` | 先构建一次，之后每次保存自动重建。在浏览器手动刷新，按 Ctrl+C 停止 |

日常构建可以离线运行。使用自动构建时无需同时运行其他构建脚本。请编辑源文件，直接修改 `dist/` 或 `SLIDE_INDEX.md` 会在下次构建时被覆盖。

## 用 Markdown 编辑幻灯片

### 修改已有页面

在[幻灯片索引](SLIDE_INDEX.md)中搜索“联合分布函数”，点击 `ch3-005` 可在 GitHub 查看[对应的源文件](content/chap03/01-two-dimensional-random-variables.md#L45)。用编辑器打开本地同名文件，搜索 `id: ch3-005`，将 `title: 联合分布函数` 改为 `title: 联合分布函数的定义`。保留原 ID，已有的页面链接就能继续使用。

保存后双击 `build-chapter.bat`，按 `3`。打开或刷新 `dist/index.html`，搜索 `ch3-005` 查看新标题。

### 新增一页分步例题

把下面整段复制到同一文件末尾，另起一行粘贴。重建第三章后搜索 `ch3-dice-demo`。播放时先显示题目，按两次空格依次显示思路和答案。

```md
<!-- slide -->
---
id: ch3-dice-demo
title: 用两枚骰子计算联合分布函数
type: example
---

:::example 例题
独立掷两枚公平的六面骰子，点数分别为 $X$ 和 $Y$。求 $F(3,4)$。
:::

:::fragment
**思路**　36 个等可能的有序点数对中，第一枚有 3 种合适的点数，第二枚有 4 种。
:::

:::fragment
$$
F(3,4)=P(X\le 3,Y\le 4)=\frac{3\times 4}{36}=\frac{1}{3}.
$$
:::

:::notes
先请学生解释为什么要区分两枚骰子的顺序。
:::
```

| 编辑操作 | 写法 |
| --- | --- |
| 新增或移动一页 | 每页从 `<!-- slide -->` 开始，到下一页标记前结束。新增时换用全课程唯一的 `id`，用小写字母开头 |
| 写公式 | 行内用 `$X\le 3$`，独立公式上下各放一行 `$$` |
| 插入图片 | 在第三章用 `![联合分布函数示意图](images/cdf.svg)`，路径相对于当前 Markdown 文件 |
| 分步展示 | 用 `:::fragment` 包住每一步，每个组件用独占一行的 `:::` 结束 |
| 新增 Markdown 文件 | 在该章 [config.yaml](content/chap03/config.yaml) 的 `sources` 列表中按播放顺序加入文件名 |

**讲者备注 `:::notes` 会写入 HTML，收到课件的人可以查看。** 双栏排版、图表、互动演示和独立复习课的更多示例见[完整编辑指南](docs/authoring.md)。

## 课程目录

| 章节 | 内容 | 页数 | 复习课 |
| --- | --- | ---: | --- |
| 1 | [概率论基本概念](content/chap01/) | 208 | |
| 2 | [随机变量及其分布](content/chap02/) | 156 | [34 页](content/decks/chap2-review/) |
| 3 | [多维随机变量及其分布](content/chap03/) | 109 | [33 页](content/decks/chap3-review/) |
| 4 | [随机变量的数字特征](content/chap04/) | 118 | [18 页](content/decks/chap4-review/) |
| 5 | [大数定律及中心极限定理](content/chap05/) | 33 | |
| 6 | [样本及抽样分布](content/chap06/) | 152 | |
| 7 | [参数估计](content/chap07/) | 95 | |

每章的 `config.yaml` 指定文件顺序、章节标题、作者和年份。复习课独立存放在 `content/decks/`。

## macOS、Linux 和命令行

安装带 npm 的 Node.js 20 或更高版本，推荐使用受支持的 LTS 版本。在项目根目录运行以下命令。

```sh
npm ci --omit=dev
npm run build
```

| 命令 | 作用 |
| --- | --- |
| `npm run build -- 3` | 只重建第三章 |
| `npm run build -- chap2-review` | 只重建第二章复习课 |
| `npm run watch` | 监听文件变化并自动重建 |
| `npm run check` | 完整构建后检查目录、源文件链接、页序、媒体及许可声明 |

## 安装与排错

- **安装向导没有出现**　电脑已有可用的 Node.js 20+ 和 npm 时会直接安装项目依赖。首次安装使用 Windows x64 或 ARM64 官方 MSI，可能需要管理员确认。脚本会先校验 SHA-256。
- **安装中断或网络错误**　请确认能访问 nodejs.org 和 npm 仓库。也可先[手动安装 Node.js LTS](https://nodejs.org/)，重新打开项目文件夹并运行 `install.bat`。学校电脑若限制脚本执行，可请管理员安装 Node.js，随后用命令行构建。
- **缺少文件或依赖**　确认已完整解压源码包并保留原目录结构。重新运行 `install.bat` 会按锁文件重新安装本项目依赖，保留 `content/` 中的修改。
- **构建报错**　根据 `ERROR:` 后的源文件名或 ID 定位出错页面，检查 YAML、图片路径、公式和组件结束标记。修正后运行 `build.bat`。
- **其他章节没有更新**　单章构建只覆盖所选课件。修改共享样式或多章内容时应完整构建。

## 勘误与使用范围

反馈问题时请附上章节、幻灯片 ID、问题描述及建议改法。部分原稿疑点记录在各章 `MIGRATION.md` 中，授课前请自行核对。

公开或转发前请检查备注、图片和题目。[第三方资源许可](THIRD_PARTY_NOTICES.md)仅适用于相应组件。项目代码和课程内容的再使用许可尚未单独声明。

仓库维护者可查看单独的[维护与发布指南](docs/publishing.md)，了解测试、打包和部署步骤。
