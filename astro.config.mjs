import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkMath from 'remark-math';
import remarkMdxMathBraces from './src/utils/remark-mdx-math-braces.mjs';
import rehypeKatex from 'rehype-katex';
import rehypeCjkSpacing from './src/utils/rehype-cjk-spacing.mjs';
import rehypeNoteMetrics from './src/utils/rehype-note-metrics.mjs';
import rehypeNoteTables from './src/utils/rehype-note-tables.mjs';
import rehypeCsDiagrams from './src/utils/cs-diagrams.mjs';

export default defineConfig({
  output: 'static',
  site: 'https://geternitier.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Applied to Markdown and MDX after built-in remark-gfm. CJK emphasis runs before math.
    remarkPlugins: [remarkCjkFriendly, remarkMdxMathBraces, remarkMath],
    remarkRehype: {
      footnoteLabel: '脚注',
      footnoteBackLabel: '返回正文',
      footnoteLabelProperties: { className: [] },
    },
    // Keep Astro's content cache in sync with the heading and word count rules.
    rehypePlugins: [rehypeKatex, rehypeCjkSpacing, [rehypeNoteMetrics, { wordCountVersion: 3, tocVersion: 1 }], rehypeNoteTables, [rehypeCsDiagrams, { dimensions: true }]],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-high-contrast' }, defaultColor: 'light' },
    smartypants: false,
  },
  vite: { plugins: [tailwindcss()] },
});
