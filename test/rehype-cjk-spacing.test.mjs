import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import rehypeCjkSpacing from '../src/utils/rehype-cjk-spacing.mjs';

const options = {
  remarkPlugins: [remarkMath],
  rehypePlugins: [rehypeKatex, rehypeCjkSpacing],
  smartypants: false,
};
const markdown = await createMarkdownProcessor(options);

test('adds a single space at mixed text and inline formula boundaries', async () => {
  const { code, metadata } = await markdown.render([
    '# 第1章Gauss消元',
    '',
    '为$A=(a_{ij})_{m\\times n}$，$A$的秩。2维空间。A中文，中文A，中文 A。',
    '',
    '（$A$）“$B$”[$C$]，数字2$x$A。',
  ].join('\n'));

  assert.match(code, /<h1 id="第1章gauss消元">第 1 章 Gauss 消元<\/h1>/u);
  assert.equal(metadata.headings[0].text, '第 1 章 Gauss 消元');
  assert.match(code, /为 <span class="katex">.*?<\/span>，<span class="katex">.*?<\/span> 的秩。2 维空间。A 中文，中文 A，中文 A。/u);
  assert.match(code, /（<span class="katex">.*?<\/span>）“<span class="katex">.*?<\/span>”\[<span class="katex">.*?<\/span>\]，数字 2 <span class="katex">.*?<\/span> A。/u);
});

test('spaces across Markdown and raw inline tags, including in tables and footnotes', async () => {
  const { code } = await markdown.render([
    '中文**A**中文，中文<em>n</em>维，矩阵<code>A</code>与向量$x$。',
    '',
    '- 列表A',
    '',
    '> 引用2',
    '',
    '| 表头A | 表头2 |',
    '| --- | --- |',
    '| 中文<strong>A</strong>中文 | 中文<em>n</em>维 |',
    '',
    '正文[^note]。',
    '',
    '[^note]: 脚注3和$x$的秩。',
  ].join('\n'));

  assert.match(code, /中文 <strong>A<\/strong> 中文，中文 <em>n<\/em> 维，矩阵 <code>A<\/code> 与向量 <span class="katex">/u);
  assert.match(code, /<li>列表 A<\/li>/u);
  assert.match(code, /<blockquote>\s*<p>引用 2<\/p>/u);
  assert.match(code, /<th>表头 A<\/th>\s*<th>表头 2<\/th>/u);
  assert.match(code, /<td>中文 <strong>A<\/strong> 中文<\/td>\s*<td>中文 <em>n<\/em> 维<\/td>/u);
  assert.match(code, /脚注 3 和 <span class="katex">.*?<\/span> 的秩。/u);
});

test('preserves code, protected HTML and both kinds of KaTeX markup', async () => {
  const source = [
    '中文`A中文1`中文，中文<kbd>A中文1</kbd>中文。',
    '',
    '中文<samp>A中文1</samp>中文，中文<var>A中文1</var>中文。',
    '',
    '~~~js',
    'const 中文1 = "A中文2";',
    '~~~',
    '',
    '<script>const value = "A中文1";</script>',
    '',
    '<style>.test::after { content: "A中文1" }</style>',
    '',
    '<svg><text>A中文1</text></svg>',
    '',
    '<span class="katex-mathml">A中文1</span>',
    '',
    '中文$\\text{中文A1}$中文。',
    '',
    '$$',
    '\\frac{a_{ij}}{b^2}',
    '$$',
  ].join('\n');
  const baseline = await createMarkdownProcessor({ ...options, rehypePlugins: [rehypeKatex] });
  const extract = (html) => html.match(/<pre\b.*?<\/pre>|<math\b.*?<\/math>/gsu);
  const { code } = await markdown.render(source);

  assert.deepEqual(extract(code), extract((await baseline.render(source)).code));
  for (const tag of ['code', 'kbd', 'samp', 'var']) {
    assert.ok(code.includes('中文 <' + tag + '>A中文1</' + tag + '> 中文'));
  }
  assert.ok(code.includes('<script>const value = "A中文1";</script>'));
  assert.ok(code.includes('<style>.test::after { content: "A中文1" }</style>'));
  assert.ok(code.includes('<svg><text>A中文1</text></svg>'));
  assert.ok(code.includes('<span class="katex-mathml">A中文1</span>'));
});
