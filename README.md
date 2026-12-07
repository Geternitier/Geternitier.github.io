# 四维法线的博客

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

- `src/site.config.ts` 集中设置站点名、描述、导航、学科、专题及 GitHub 链接。
- `src/content/notes/` 保存源笔记，内容规则位于 `src/content.config.ts`。
- `src/pages/` 包含首页、分类、阅读页、RSS、搜索索引及 404。
- `src/components/`、`src/layouts/` 和 `src/styles/` 提供页面组件、布局与样式。
- `.github/workflows/deploy.yml` 负责检查、构建及发布。

## 新增笔记

在 `src/content/notes/<学科>/<专题目录>/` 下新建 Markdown 或 MDX 文件。例如，把下列笔记保存为 `src/content/notes/math/real-analysis/01-measure.md`，构建后会出现「数学 › 实分析」以及 `/categories/math/real-analysis/`。

~~~md
---
title: 测度的定义
description: 用一句话概括读者会读到什么。
date: 2026-12-07
category: math
order: 1
tags: [测度]
draft: false
---

## 第一节

这里可以使用行内公式 $x^2$，也可以把独立公式放进块级定界符。

$$
\sum_{i=1}^{n}i=\frac{n(n+1)}{2}
$$
~~~

- `category` 填写 `math`、`ml`、`politics`、`economics` 或 `history`。二级专题默认取文件的父目录名。可以在 `src/site.config.ts` 中添加显示名称、英文名和简介，也可以在笔记中用 `topic` 与 `topicSlug` 指定名称与路径。未登记的专题目录会自动出现。没有专题目录或专题字段的笔记归入「综合笔记」。
- `order` 是专题内的正整数章节号，控制书架默认顺序及阅读页上下篇。省略时可从 `01-`、`02-` 这样的文件名前缀推导。书架也可按 `updated` 倒序排列，省略 `updated` 时使用 `date`。
- 学科和专题只在有已发布笔记时出现在导航和站点地图中。`draft: true` 会将笔记排除在公开页面、RSS 和搜索索引之外。
- 示例笔记的阅读链接为 `/notes/math/real-analysis/01-measure/`。移动已经发布的文件时，可以用 `slug` 保留旧地址，例如六篇高等代数笔记继续使用 `/notes/algebra-*/`。

图片可以存放在 `public/images/`，在正文使用 `![图注](/images/example.png)` 引用。使用边注时可改用 `.mdx`，导入 `@/components/Sidenote.astro` 后插入 `<Sidenote id="example" title="说明">边注文案</Sidenote>`。请为每条边注使用唯一的 `id`。

## 发布

提交并推送至 `main` 后，GitHub Actions 会安装锁定版本的依赖、检查并构建，最后将 `dist/` 部署到 GitHub Pages。仓库的 **Settings → Pages → Source** 使用 **GitHub Actions**。RSS 与站点地图分别位于 `/rss.xml` 和 `/sitemap-index.xml`。
