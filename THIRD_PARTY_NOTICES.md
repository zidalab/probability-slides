# 第三方资源

| 资源 | 项目中的用途 | 许可与出处 |
| --- | --- | --- |
| Reveal.js 5.2.1 | 幻灯片引擎、样式、讲者视图 | [MIT](vendor/reveal-LICENSE) · [上游](https://github.com/hakimel/reveal.js) |
| KaTeX 0.16.22 | 数学渲染、自动识别公式和数学字体 | [MIT](vendor/katex-LICENSE) · [上游](https://github.com/KaTeX/KaTeX) |
| Noto Sans CJK SC | `theme/fonts/lecture-1.woff` 和 `lecture-2.woff` 内部标识的 Regular 和 Bold 字体 | [SIL OFL 1.1](vendor/noto-cjk-LICENSE) · [上游许可](https://github.com/notofonts/noto-cjk/blob/main/Sans/LICENSE) |

构建器把以上声明嵌入各章和复习课 HTML 源码末尾。课程字体文件来自历史课件，CSS 名称为 `LectureSans`，文件内版权信息为 © 2014–2021 Adobe。字体覆盖范围有限，其他汉字可能使用系统字体。

本地构建使用 markdown-it 和 yaml，浏览器验收使用 Playwright。依赖版本与完整依赖树见 [package-lock.json](package-lock.json)。项目不随附 Node.js 安装程序。

这些许可不覆盖授课文本、例题、课件插图或其他作者的作品。来源说明见各章迁移记录。
