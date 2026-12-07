# geternitier

关于数学、机器学习、政治、经济与历史的中文知识博客。采用 Astro 5、Tailwind CSS、Markdown / MDX、KaTeX 与 Shiki。

## 本地运行

使用 Node.js 24 和 npm。

~~~sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
~~~

开发服务器默认使用 `http://localhost:4321/`，预览服务器用于校验 `dist/` 静态产物。

## 目录

- `src/site.config.ts` 集中设置站点名、标语、导航、学科及 GitHub 链接。
- `src/content/notes/` 保存源笔记，内容规则位于 `src/content.config.ts`。
- `src/pages/` 包含首页、分类、阅读页、RSS、搜索索引及 404。
- `src/components/`、`src/layouts/` 和 `src/styles/` 提供页面组件、布局与样式。
- `.github/workflows/deploy.yml` 负责检查、构建及发布。

## 新增笔记

在 `src/content/notes/` 新建 `my-note.md`。建议文件名用小写英文和连字符，对应 `/notes/my-note/`。

~~~md
---
title: 笔记标题
description: 用一句话概括读者会读到什么。
date: 2026-12-07
category: math
tags: [线性代数, 阅读笔记]
featured: false
draft: false
---

## 第一节

这里可以使用行内公式 $x^2$，也可以把独立公式放进块级定界符。

$$
\sum_{i=1}^{n}i=\frac{n(n+1)}{2}
$$
~~~

`category` 可填写 `math`、`ml`、`politics`、`economics` 或 `history`。`updated` 可填写最后更新日期。`featured: true` 将笔记纳入首页精选，最新的精选笔记用于公告与阅读入口。`draft: true` 会将文章排除在公开页面、RSS 和索引之外。

图片可以存放在 `public/images/`，在正文使用 `![图注](/images/example.png)` 引用。使用边注时可改用 `.mdx`，导入 `@/components/Sidenote.astro` 后插入 `<Sidenote id="example" title="说明">边注文案</Sidenote>`。请为每条边注使用唯一的 `id`。

## 发布

提交并推送至 `main` 后，GitHub Actions 会安装锁定版本的依赖、检查并构建，最后将 `dist/` 部署到 GitHub Pages。仓库的 **Settings → Pages → Source** 使用 **GitHub Actions**。RSS 与站点地图分别位于 `/rss.xml` 和 `/sitemap-index.xml`。
