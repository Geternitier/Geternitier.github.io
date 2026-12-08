import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCjkSpacing from './src/utils/rehype-cjk-spacing.mjs';
import rehypeNoteMetrics from './src/utils/rehype-note-metrics.mjs';

export default defineConfig({
  output: 'static',
  site: 'https://geternitier.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    remarkRehype: {
      footnoteLabel: '脚注',
      footnoteBackLabel: '返回正文',
      footnoteLabelProperties: { className: [] },
    },
    // Keep Astro's content cache in sync with the word count rules.
    rehypePlugins: [rehypeKatex, rehypeCjkSpacing, [rehypeNoteMetrics, { wordCountVersion: 2 }]],
    shikiConfig: { theme: 'github-light' },
    smartypants: false,
  },
  vite: { plugins: [tailwindcss()] },
});
