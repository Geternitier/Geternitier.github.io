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

- **Rank** 取一级学科目录，按 `src/site.config.ts` 的学科顺序为有已发布笔记的学科分配 `RK0`、`RK1` 等。旧笔记可用 `category` 指定学科。
- **Chip** 默认取笔记的父目录，在各 Rank 内按专题配置顺序编为 `CHP0`、`CHP1` 等。未登记的专题自动出现，按目录名排序并排在已配置专题之后。可配置中文名、英文名和简介，或用 `topic`、`topicSlug` 定制名称与路径。没有专题目录或专题字段的笔记归入「综合笔记」。
- **Bank** 在各 Chip 内按 `order` 分配 `BK01`、`BK02` 等。没填 `order` 的笔记排在有序笔记之后，按 `date` 从早到晚排列。分类页也可按 `updated` 倒序浏览，缺省用 `date`。完整地址如 `RK0·CHP0·BK01`。文章的 H2 依次获得 Subarray 编号 `SA0`、`SA1` 等，每个 Subarray 内的 H3 独立从 `WL00` 开始编号。
- 空 Rank 和空 Chip 不生成公开路由，`draft: true` 不参与编址、RSS 或搜索。编号随已发布内容和配置顺序重新计算。
- 示例笔记的阅读链接为 `/notes/math/real-analysis/01-measure/`。移动已发布笔记时，可用 `slug` 保留原地址。六篇高等代数笔记继续使用 `/notes/algebra-*/`。

图片可以存放在 `public/images/`，在正文使用 `![图注](/images/example.png)` 引用。使用边注时可改用 `.mdx`，导入 `@/components/Sidenote.astro` 后插入 `<Sidenote id="example" title="说明">边注文案</Sidenote>`。请为每条边注使用唯一的 `id`。

## 发布

提交并推送至 `main` 后，GitHub Actions 会安装锁定版本的依赖、检查并构建，最后将 `dist/` 部署到 GitHub Pages。仓库的 **Settings → Pages → Source** 使用 **GitHub Actions**。RSS 与站点地图分别位于 `/rss.xml` 和 `/sitemap-index.xml`。
