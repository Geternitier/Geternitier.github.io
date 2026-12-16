import assert from 'node:assert/strict';
import test from 'node:test';
import { createProcessor } from '@mdx-js/mdx';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import rehypeCjkSpacing from '../src/utils/rehype-cjk-spacing.mjs';
import rehypeNoteTables from '../src/utils/rehype-note-tables.mjs';

const markdown = await createMarkdownProcessor({
  rehypePlugins: [rehypeCjkSpacing, rehypeNoteTables],
});

test('moves leading Markdown captions below their respective scroll containers', async () => {
  const { code } = await markdown.render([
    '<div id="first" class="table-caption">',
    '',
    '**表1**：Markdown表格',
    '',
    '</div>',
    '',
    '| Col A | Col B |',
    '| ----- | ----- |',
    '| One   | Two   |',
    '',
    '<div id="second" class="table-caption">表2</div>',
    '',
    '<!-- The caption is still adjacent -->',
    '',
    '<table class="complex-table"><tr><td colspan="2">Three</td></tr></table>',
  ].join('\n'));

  assert.match(code, /<div class="table-scroll"><table aria-labelledby="first">[\s\S]*?<\/table><\/div><div id="first" class="table-caption">\s*<p><strong>表 1<\/strong>：Markdown 表格<\/p>/u);
  assert.match(code, /<div class="table-scroll"><table class="complex-table" aria-labelledby="second"><tbody><tr><td colspan="2">Three<\/td><\/tr><\/tbody><\/table><\/div><div id="second" class="table-caption">表 2<\/div>/u);
});

test('moves native captions outside the scroll area and retains their accessible names', async () => {
  const { code } = await markdown.render([
    '<div id="note-table-caption-1"></div>',
    '',
    '<div class="table-scroll"><table><caption class="summary">表1</caption><tr><td>A</td></tr></table></div>',
    '',
    '<table aria-label="Explicit"><caption id="native">表2</caption><tr><td>B</td></tr></table>',
  ].join('\n'));

  assert.equal((code.match(/class="table-scroll"/g) ?? []).length, 2);
  assert.doesNotMatch(code, /<caption\b/u);
  assert.match(code, /<table aria-labelledby="note-table-caption-2">[\s\S]*?<\/table><\/div><div class="summary table-caption" id="note-table-caption-2">表 1<\/div>/u);
  assert.match(code, /<table aria-label="Explicit"><tbody><tr><td>B<\/td><\/tr><\/tbody><\/table><\/div><div id="native" class="table-caption">表 2<\/div>/u);
});

test('moves MDX JSX captions below the scroll container', async () => {
  const processor = createProcessor({
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeNoteTables],
  });
  const code = String(await processor.process([
    '<div id="tab-2-1" class="table-caption">',
    '',
    '**表 2.1**：对比',
    '',
    '</div>',
    '',
    '| A | B |',
    '| - | - |',
    '| 1 | 2 |',
  ].join('\n')));
  const table = code.indexOf('table-scroll');
  const caption = code.indexOf('tab-2-1');
  assert.ok(table >= 0 && caption > table);
  assert.match(code, /"aria-labelledby": "tab-2-1"/);
});
