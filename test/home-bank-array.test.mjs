import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { compile } from '@mdx-js/mdx';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkMdxMathBraces from '../src/utils/remark-mdx-math-braces.mjs';
import metrics from '../src/utils/rehype-note-metrics.mjs';
import {
  displayNoteTitle,
  formatHomeStatus,
  homeSorts,
  initialHomeView,
  queryHomeBanks,
  selectHomeChip,
  selectHomeRank,
  selectHomeSort,
} from '../src/lib/home-bank-array.ts';

const chapters = {
  'src/content/notes/cs/data-structures/01-overview.mdx': ['cs-ds-overview', 0],
  'src/content/notes/cs/data-structures/02-linear-lists.mdx': ['cs-ds-linear-lists', 7],
  'src/content/notes/cs/data-structures/03-trees.mdx': ['cs-ds-trees', 6],
  'src/content/notes/cs/data-structures/04-graphs.mdx': ['cs-ds-graphs', 8],
  'src/content/notes/cs/data-structures/05-searching.mdx': ['cs-ds-searching', 8],
  'src/content/notes/cs/data-structures/06-sorting.mdx': ['cs-ds-sorting', 12],
};

async function workbenches(source) {
  const file = await compile(source, {
    remarkPlugins: [remarkCjkFriendly, remarkMdxMathBraces, remarkMath],
    rehypePlugins: [rehypeKatex, metrics],
  });
  return file.data.astro.frontmatter.dramMetrics.workbenches;
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (/\.mdx?$/.test(entry)) files.push(path.replaceAll('\\', '/'));
  }
  return files;
}

test('workbench counts ignore imports and code, and match the six data-structure notes', async () => {
  const concealed = await workbenches([
    "import AlgoWorkbench from './AlgoWorkbench.astro'",
    '',
    '```js',
    '<AlgoWorkbench id="hidden" />',
    '```',
    '',
    '<pre><code><AlgoWorkbench id="hidden" /></code></pre>',
    '',
    '<AlgoWorkbench id="one" />',
    '<AlgoWorkbench id="two" />',
  ].join('\n'));
  assert.equal(concealed, 2);

  const counts = [];
  for (const [path, [slug, expected]] of Object.entries(chapters)) {
    const source = readFileSync(path, 'utf8');
    assert.match(source, new RegExp(`slug:\\s*${slug}`));
    const found = await workbenches(source);
    assert.equal(found, expected, slug);
    counts.push(found);
  }
  assert.deepEqual(counts, [0, 7, 6, 8, 8, 12]);
  assert.equal(counts.reduce((sum, count) => sum + count, 0), 41);

  const extras = walk('src/content').filter((path) => {
    if (Object.hasOwn(chapters, path)) return false;
    return /<AlgoWorkbench\b/.test(readFileSync(path, 'utf8'));
  });
  assert.deepEqual(extras, []);
});

function bank(partial) {
  return {
    address: 'RK0·CHP0·BK01',
    title: '标题',
    rawTitle: '标题',
    rankName: '数学',
    rankEnglish: 'Mathematics',
    chipName: '高等代数',
    chipEnglish: 'Advanced Algebra',
    date: '2026-10-26',
    words: 100,
    workbenches: 0,
    taxonomyIndex: 0,
    rankCode: 'RK0',
    chipCode: 'CHP0',
    url: '/notes/example/',
    ...partial,
  };
}

const rows = [
  bank({ address: 'RK0·CHP1·BK11', title: '定积分', rawTitle: '定积分', chipName: '本科', chipEnglish: 'Undergraduate', date: '2026-12-16', words: 20, taxonomyIndex: 16, rankCode: 'RK0', chipCode: 'CHP1' }),
  bank({ address: 'RK1·CHP2·BK01', title: '绪论', rawTitle: '数据结构 · 绪论', chipName: '数据结构', chipEnglish: 'Data Structures', date: '2026-12-16', words: 10, taxonomyIndex: 28, rankCode: 'RK1', chipCode: 'CHP2' }),
  bank({ address: 'RK1·CHP2·BK06', title: '排序', rawTitle: '数据结构 · 排序', chipName: '数据结构', chipEnglish: 'Data Structures', date: '2026-12-16', words: 12, workbenches: 12, taxonomyIndex: 33, rankCode: 'RK1', chipCode: 'CHP2' }),
  bank({ address: 'RK2·CHP0·BK01', title: '导论', rawTitle: '导论', rankName: '政治', rankEnglish: 'Politics', chipName: '教学', chipEnglish: 'Teaching', date: '2026-12-15', words: 30, taxonomyIndex: 34, rankCode: 'RK2', chipCode: 'CHP0' }),
];

test('home array sorts by recent date or chapter order and never by word count', () => {
  assert.deepEqual(homeSorts, ['date', 'order']);
  assert.equal(displayNoteTitle('数据结构 · 排序', '数据结构'), '排序');
  assert.equal(displayNoteTitle('排序', '数据结构'), '排序');
  const recent = queryHomeBanks(rows, initialHomeView());
  assert.deepEqual(recent.visible.map((entry) => entry.title), ['定积分', '绪论', '排序', '导论']);
  const ordered = queryHomeBanks(rows, selectHomeSort(initialHomeView(), 'order'));
  assert.deepEqual(ordered.matches.map((entry) => entry.taxonomyIndex), [16, 28, 33, 34]);
  const hit = queryHomeBanks(rows, { ...initialHomeView(), query: 'RK1·CHP2·BK06' });
  assert.deepEqual(hit.matches.map((entry) => entry.title), ['排序']);
  const loose = queryHomeBanks(rows, { ...initialHomeView(), query: 'rk1/chp2/bk06' });
  assert.deepEqual(loose.matches.map((entry) => entry.title), ['排序']);
  const crossed = queryHomeBanks(rows, { ...initialHomeView(), query: 'POLITICS 导论' });
  assert.deepEqual(crossed.matches.map((entry) => entry.title), ['导论']);
  const empty = queryHomeBanks(rows, { ...initialHomeView(), query: '不存在的词' });
  assert.equal(empty.matches.length, 0);
  assert.equal(formatHomeStatus(empty), '0 篇 · 0 字');
});

test('rank toggles back to everything and a chip expands in chapter order', () => {
  const ranked = selectHomeRank(initialHomeView(), 'RK1');
  assert.deepEqual([ranked.rank, ranked.chip, ranked.sort, ranked.query], ['RK1', '', 'date', '']);
  assert.equal(selectHomeRank(ranked, 'RK1').rank, '');
  const chip = selectHomeChip('RK1·CHP2', 'RK1');
  assert.deepEqual([chip.rank, chip.chip, chip.sort], ['RK1', 'RK1·CHP2', 'order']);
  const result = queryHomeBanks(rows, chip);
  assert.deepEqual(result.visible.map((entry) => entry.address), ['RK1·CHP2·BK01', 'RK1·CHP2·BK06']);
  assert.equal(result.pages, 1);
  assert.equal(selectHomeChip('', 'RK1').rank, '');
});
