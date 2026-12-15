import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import spacing from '../src/utils/rehype-cjk-spacing.mjs';
import metrics from '../src/utils/rehype-note-metrics.mjs';
import { buildToc } from '../src/lib/toc.ts';
import { fitsTrunk, locate, pathTo, visibleCurrent } from '../src/lib/reading-state.ts';

const markdown = await createMarkdownProcessor({
  remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, spacing, metrics],
  smartypants: false, syntaxHighlight: false,
});

async function tree(source) {
  const { code, metadata: { headings, frontmatter } } = await markdown.render(source);
  const data = frontmatter.dramMetrics;
  return { code, headings, data, entries: buildToc(headings, data) };
}

test('real slugs, reset per WL, direct columns and leaf distinction', async () => {
  const { entries, data, headings } = await tree([
    '## A', '## B', '## C', '## D', '### WL', '#### 为什么',
    '### WL', '#### 为什么', '## 交换机', '#### MAC', '#### VLAN', '## F',
  ].join('\n'));
  assert.deepEqual(entries.map((e) => e.address), [
    'SA0', 'SA1', 'SA2', 'SA3', 'SA3·WL00', 'SA3·WL00·C00', 'SA3·WL01', 'SA3·WL01·C00',
    'SA4', 'SA4·C00', 'SA4·C01', 'SA5',
  ]);
  assert.deepEqual([entries[5].slug, entries[7].slug], ['为什么', '为什么-1']);
  assert.deepEqual(entries[8].children, [9, 10]);
  assert.deepEqual(entries[11].children, []);
  assert.deepEqual([data.subarrays, data.wordlines, data.columns], [6, 2, 4]);
  assert.throws(() => buildToc(headings.slice(1), data));
  assert.throws(() => buildToc(headings.toReversed(), data));
  headings[1].slug = headings[0].slug;
  assert.throws(() => buildToc(headings, data));
});

test('labels keep CJK spacing and code, consume KaTeX once, leave Astro IDs intact', async () => {
  const source = '## Jordan标准形\n### 计算 $A$ 与 `x.y`\n#### $x^{2}$';
  const { entries, code, data } = await tree(source);
  assert.deepEqual(entries.map((e) => e.text), ['Jordan 标准形', '计算 A 与 x.y', 'x^{2}']);
  assert.equal(data.formulas, 2);
  assert.match(code, /data-col-code="C00"/);
  assert.equal((code.match(/class="katex"/g) ?? []).length, 2);
  const original = await createMarkdownProcessor({
    remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, spacing], syntaxHighlight: false,
  });
  const result = await original.render(source);
  assert.deepEqual(entries.map((e) => e.slug), result.metadata.headings.map((h) => h.slug));
});

test('five reading states, inclusive reading line and tied heading positions', () => {
  const base = { tops: [200, 300, 400, 800], depths: [2, 3, 4, 2], end: 700, limit: 900, atBottom: false };
  const at = (y, extra) => locate({ ...base, y, line: y + 100, ...extra });
  assert.deepEqual([99, 100, 200, 300, 698].map((y) => at(y).phase),
    ['PREAMBLE', 'SA_INTRO', 'WL_INTRO', 'COL_ACTIVE', 'BOTTOM_REACHED']);
  assert.equal(at(200, { tops: [200, 300, 300, 800] }).index, 2);
  assert.equal(at(0, { end: -50 }).index, -1);
  assert.equal(at(900, { tops: [] }).index, -1);
  assert.equal(at(898, { end: 960 }).phase, 'BOTTOM_REACHED');
  assert.equal(at(688, { atBottom: true }).phase, 'BOTTOM_REACHED');
  assert.equal(at(687, { atBottom: true }).index, 2);
  assert.deepEqual(at(900, { target: 2, atBottom: true }), { phase: 'COL_ACTIVE', index: 2 });
  assert.equal(at(900).index, 3);
});

test('only the first collapsed ancestor proxies the active column', () => {
  const path = pathTo(2, [-1, 0, 1]);
  assert.deepEqual(path, [0, 1, 2]);
  const open = new Set([0, 1]);
  const current = () => visibleCurrent(path, (i) => open.has(i));
  assert.equal(current(), 2);
  open.delete(1);
  assert.equal(current(), 1);
  open.delete(0);
  assert.equal(current(), 0);
  assert.equal(visibleCurrent([], () => true), -1);
  assert.deepEqual(pathTo(2, [-1, 0, 0]), [0, 2]);
});

test('capacity hysteresis only reopens with eight pixels to spare', () => {
  assert.equal(fitsTrunk(600, 600), true);
  assert.equal(fitsTrunk(600, 599, true), false);
  assert.equal(fitsTrunk(600, 607, false), false);
  assert.equal(fitsTrunk(600, 608, false), true);
});
