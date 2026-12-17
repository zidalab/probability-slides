# 维护与发布

仓库名按 [zidalab/probability-slides](https://github.com/zidalab/probability-slides) 配置。若以后更名，请同步修改 README、`templates/catalog.html`、`scripts/verify-catalog.cjs` 和本指南的链接。

| 操作 | GitHub 上的结果 |
| --- | --- |
| 推送分支或提交拉取请求 | [Verify course](../.github/workflows/check.yml) 在 Windows 上检查安装、构建和索引 |
| 在公开仓库推送 `main` | [Pages 工作流](../.github/workflows/pages.yml) 构建、检查并部署 `dist/` |
| 在公开仓库推送新的正式版本标签，例如 `v1.0.0` | [Release 工作流](../.github/workflows/release.yml) 构建标签对应的课件，创建正式版并附上离线包 |

网站展示 `main` 上最近一次成功部署的内容。整包下载始终指向最新正式 Release，两者可能不同。第一次发布 Release 之前，整包下载链接尚不可用。

## 首次上传

### 1. 在 GitHub 创建空仓库

使用 **zidalab** 登录 [GitHub 新建仓库页面](https://github.com/new)，选择该账号为 Owner，仓库名填 `probability-slides`。建议先选 **Private**，方便核对内容。不要勾选初始化 README、.gitignore 或许可证。项目中已经有 README 和 Git 配置。

### 2. 从 Windows PowerShell 提交当前项目

在含 `install.bat`、`package.json` 和 `.github/` 的文件夹执行以下命令。请勿把它的父目录作为仓库根目录。首次执行前，安装 [Git for Windows](https://git-scm.com/download/win)。

```powershell
git init -b main
git config user.name
git config user.email
git add .
git status --short
```

检查提交作者和邮箱是否适合公开。确认暂存清单包含 `.github/workflows/`、`content/`、`docs/` 和构建脚本，没有 `node_modules/`、`dist/`、`.build-*/` 或 `release/`。如有不想公开的私人内容，先从文件中移除并重新执行 `git add .`，避免写入提交历史。然后执行以下命令。

```powershell
git commit -m "Publish probability and statistics course materials"
git remote add origin https://github.com/zidalab/probability-slides.git
git push -u origin main
```

首次推送若出现登录提示，按 Git 凭据管理器的提示授权。若提示远程仓库已有提交，先检查远程内容和仓库地址，避免强制推送。

### 3. 核对内容并公开

首次公开前逐项核对以下内容。

- 确认课件原稿、教材图表、题目和字体的来源、署名与再发布权限。第三方许可见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。
- 搜索 `:::notes`，并检查正文、答案、图片和配置中的个人信息。源文件和播放文件都包含讲者备注。
- 核对各章 `MIGRATION.md` 中记录的原稿疑点。构建和浏览器测试不检查定理或答案是否正确。
- 决定代码与教学内容各自的许可范围。补上相应的许可证并同步更新 README 和发布包，确保分享的文件都有适用的许可声明。
- 如果参与者会提交代码或 Markdown，请先审阅再合并。构建器允许可信的内联 HTML，不适合作为公开上传转换服务。

在仓库 **Actions** 确认 `Verify course` 通过。确认可公开后，前往 **Settings → General → Danger Zone → Change repository visibility**，按提示切换到 **Public**。如果建仓时已经选择 Public，可跳过切换步骤。

### 4. 开通 Pages 并做首次部署

在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。打开 **Actions → Publish course to GitHub Pages → Run workflow**，选择 `main` 并运行。仅切换可见性不会产生推送事件，首次手动运行可确保部署生效。之后每次推送 `main` 均会自动更新网站。

检查 [课程主页](https://zidalab.github.io/probability-slides/)。工作流上传 `dist/` 的内容，访问地址不含 `/dist/`。如果账号配置了自定义域名，请以 **Settings → Pages** 显示的网址为准。

### 5. 发布第一个离线包

确认本地 `main` 指向希望发布的已推送提交。切换到公开仓库之后，再创建和推送版本标签。

```powershell
git tag -a v1.0.0 -m "First public release"
git push origin v1.0.0
```

在 **Actions → Publish offline release** 查看构建日志。工作流使用 GitHub 提供的 `GITHUB_TOKEN` 和托管运行器上的 GitHub CLI，自动创建正式 Release，上传 `probability-slides-offline.zip` 并标记为 Latest。无需在本机安装 GitHub CLI 或预先创建同名 Release。若写入权限被组织策略限制，请检查工作流权限。

首次发布成功后检查三个入口。

1. [Releases](https://github.com/zidalab/probability-slides/releases/latest) 页的 **Assets → probability-slides-offline.zip**。
2. [README](../README.md) 顶部的[离线包直链](https://github.com/zidalab/probability-slides/releases/latest/download/probability-slides-offline.zip)。
3. [课程主页](https://zidalab.github.io/probability-slides/) 上的 **下载全部离线课件** 按钮。

解压后直接打开 `index.html`。GitHub 自动提供的 Source code 归档用于编辑源码，不含构建产物。用户也可以通过 **Code → Download ZIP** 或 `git clone` 获取源码。

## 后续更新

修改课件后在项目目录运行以下命令。确保 `SLIDE_INDEX.md` 与源文件一起提交。

```powershell
npm.cmd run build
npm.cmd run check
git add .
git status --short
git commit -m "Update course slides"
git push
```

这会更新网站。需要同步更新下载包时，再推送一个更高的新版本，例如 `git tag -a v1.0.1 -m "Update slides"` 和 `git push origin v1.0.1`。版本标签采用 `v主版本.次版本.修订号`，不带预发布后缀。每次发布都会指定为最新正式版，请勿重用旧标签。

## 本地打包与验收

在 Windows 10/11 上运行 `npm.cmd run package:windows`。脚本重建课程、执行静态检查，并使用系统的 tar.exe 生成唯一的发行附件 `release/probability-slides-offline.zip`。压缩包包含目录、已登记的课件及实际引用的媒体，工作流会从标签重新构建，不需要提交本地 ZIP。

在项目根目录执行以下命令。只有最后两项浏览器测试需要完整的开发依赖、Chrome 和 Edge。

```sh
npm ci
npm run build
npm run check
npm run verify:decks
npm run verify
npm run verify:catalog
```

`npm run check` 核对整门课的章节、目录、页面顺序、源文件行号、媒体文件和许可声明。浏览器测试包含第一章、第三章和目录的离线行为。其他章节的逐页测试请见[编辑指南](authoring.md)。提交内容改动时一并提交重新生成的 `SLIDE_INDEX.md`。

## 更新 Windows 安装器

`scripts/install-windows.ps1` 中的 Node.js 版本和 x64、ARM64 两种 MSI 校验值需要成组更新。请从 [Node.js 官方发行记录](https://nodejs.org/en/blog/release/v24.24.0) 确认版本及对应文件的 SHA-256。安装脚本仅在找不到符合要求的 Node.js 时启动向导。已有合适版本但 npm 损坏时，脚本会提示先修复。

参考 [GitHub 已有项目上传指南](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)、[Pages 发布源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 和 [GitHub CLI 发布说明](https://cli.github.com/manual/gh_release_create)。
