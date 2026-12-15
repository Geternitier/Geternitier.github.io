import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCjkSpacing from './src/utils/rehype-cjk-spacing.mjs';
import rehypeNoteMetrics from './src/utils/rehype-note-metrics.mjs';
import rehypeNoteTables from './src/utils/rehype-note-tables.mjs';
import rehypeCsDiagrams from './src/utils/cs-diagrams.mjs';

export default defineConfig({
  output: 'static',
  site: 'https://geternitier.github.io',
  trailingSlash: 'always',
  redirects: {
    '/categories/math/linear-algebra/': '/categories/math/advanced-algebra/',
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    remarkRehype: {
      footnoteLabel: '脚注',
      footnoteBackLabel: '返回正文',
      footnoteLabelProperties: { className: [] },
    },
    // Keep Astro's content cache in sync with the word count rules.
    rehypePlugins: [rehypeKatex, rehypeCjkSpacing, [rehypeNoteMetrics, { wordCountVersion: 2 }], rehypeNoteTables, rehypeCsDiagrams],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-high-contrast' }, defaultColor: 'light' },
    smartypants: false,
  },
  vite: { plugins: [tailwindcss()] },
});
