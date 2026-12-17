# 概率论与数理统计 · 交互式课件

数学类课程的课件通常包含大量公式，使用 PowerPoint 制作时编辑繁琐、排版欠缺美观，也难以借助 AI 辅助编写与修改。本仓库以单文件 HTML 作为课件的呈现与播放形式——样式、脚本与资源均内嵌在 HTML 中，无需额外的工作文件夹，单个文件即可直接在浏览器中独立离线运行；教师只需用 Markdown（配合 LaTeX 公式）编写和修改课件，既能保证公式清晰、版式整洁，也便于结合 AI 工具高效备课。本仓库包含《概率论与数理统计》七章正课与三套复习课，共 956 页，支持在线浏览与离线播放。

**[在线浏览课件](https://zidalab.github.io/probability-slides/) · [下载全部离线课件](https://github.com/zidalab/probability-slides/releases/latest/download/probability-slides-offline.zip)** · [幻灯片索引](SLIDE_INDEX.md) · [完整编辑指南](docs/authoring.md)

![课程目录预览，左侧为七章课程，右侧为三套复习课](docs/catalog.png)

## 直接播放课件

- **在线播放**　打开[课程目录](https://zidalab.github.io/probability-slides/)，选择章节，或按标题和页面 ID 搜索指定内容。
- **离线播放**　在课程目录点击 **下载全部离线课件**，也可以在 [GitHub Releases](https://github.com/zidalab/probability-slides/releases) 中展开相应版本的 **Assets**，下载 `probability-slides-offline.zip`。完整解压后，用 Chrome 或 Edge 打开 `index.html` 即可上课使用，无需安装任何软件环境。

播放时按空格前进，按左箭头后退，按 `Esc` 查看全章概览，按 `F` 切换全屏，按 `S` 打开讲者窗口。手机建议横屏播放。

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

每章的 `config.yaml` 指定文件顺序、章节标题、作者和年份；复习课独立存放在 `content/decks/`。

## 在 Windows 上下载与构建课件

如需根据教学需要修改例题、调整公式或增删页面，可下载源码在本地生成自己的 HTML 课件：

1. **下载源码**：打开 [GitHub 仓库](https://github.com/zidalab/probability-slides)，点击 **Code → Download ZIP**，将整个压缩包解压到可写目录。
2. **首次安装与构建**：联网状态下，在含有 `package.json` 的文件夹中双击 **`install.bat`**。如果弹出 Node.js 安装向导，保留 npm 和 Add to PATH，按提示完成安装，脚本会自动继续安装依赖并构建全部课件。
3. **预览结果**：打开 **`dist/index.html`** 确认可以正常播放。每章还会生成一个独立的单文件 HTML（例如 `dist/Chap3.html`），方便单独带去教室。
4. **修改并重新生成**：用支持 UTF-8 的文本编辑器（如 VS Code）修改 `content/` 下的 Markdown 文件，保存后双击 **`build.bat`**，完成后刷新浏览器即可看到改动。

| 双击文件 | 用途 |
| --- | --- |
| `install.bat` | 首次安装或修复依赖，随后构建全部课件 |
| `build.bat` | 重新生成整门课程，更新目录和索引 |
| `build-chapter.bat` | 按 1–7 选择章节，按 A、B、C 分别选择第二、三、四章复习课 |
| `watch.bat` | 先构建一次，之后每次保存自动重建。在浏览器手动刷新，按 Ctrl+C 停止 |

日常构建可以离线运行。使用自动构建时无需同时运行其他构建脚本。请编辑 `content/` 下的源文件，直接修改 `dist/` 或 `SLIDE_INDEX.md` 会在下次构建时被覆盖。

## 用 Markdown 编辑幻灯片

### 修改已有页面

在[幻灯片索引](SLIDE_INDEX.md)中搜索“联合分布函数”，点击 `ch3-005` 可查看[对应的源文件](content/chap03/01-two-dimensional-random-variables.md#L45)。用编辑器打开本地同名文件，搜索 `id: ch3-005`，将 `title: 联合分布函数` 改为 `title: 联合分布函数的定义`。保留原 ID，已有的页面链接就能继续使用。

保存后双击 `build-chapter.bat`，按 `3`。打开或刷新 `dist/index.html`，搜索 `ch3-005` 即可看到新标题。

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

**注意：讲者备注 `:::notes` 会写入 HTML，收到课件的人可以查看。** 双栏排版、图表、互动演示和独立复习课的更多示例见[完整编辑指南](docs/authoring.md)。

## 安装与排错

- **安装向导没有出现**　电脑已有可用的 Node.js 20+ 和 npm 时会直接安装项目依赖。首次安装使用 Windows x64 或 ARM64 官方 MSI，可能需要管理员确认。脚本会先校验 SHA-256。
- **安装中断或网络错误**　请确认能访问 nodejs.org 和 npm 仓库。也可先[手动安装 Node.js LTS](https://nodejs.org/)，重新打开项目文件夹并运行 `install.bat`。学校电脑若限制脚本执行，可请管理员安装 Node.js，随后用命令行构建。
- **缺少文件或依赖**　确认已完整解压源码包并保留原目录结构。重新运行 `install.bat` 会按锁文件重新安装本项目依赖，保留 `content/` 中的修改。
- **构建报错**　根据 `ERROR:` 后的源文件名或 ID 定位出错页面，检查 YAML、图片路径、公式和组件结束标记。修正后运行 `build.bat`。
- **其他章节没有更新**　单章构建只覆盖所选课件。修改共享样式或多章内容时应完整构建。

## macOS、Linux 与命令行

如需使用 Git 获取源码，或在 macOS / Linux 下通过命令行构建，请先安装带 npm 的 Node.js 20 或更高版本（推荐 LTS 版本），然后在终端运行：

```sh
git clone https://github.com/zidalab/probability-slides.git
cd probability-slides
npm ci --omit=dev
npm run build
```

| 命令 | 作用 |
| --- | --- |
| `npm run build -- 3` | 只重建第三章 |
| `npm run build -- chap2-review` | 只重建第二章复习课 |
| `npm run watch` | 监听文件变化并自动重建 |

## 使用范围与说明

- 公开或转发课件前请检查讲者备注、图片和题目。[第三方资源许可](THIRD_PARTY_NOTICES.md)仅适用于相应组件。项目代码和课程内容的再使用许可尚未单独声明。
- 在线目录在 GitHub Pages 部署后可用；离线下载链接在首次正式发布附带离线包的版本后生效，始终指向最新正式版。
