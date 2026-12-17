import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { algorithmList } from '../src/data/ds-algorithms/index.ts';
import { deepEqual, executeSync, formatCaseInput } from '../src/lib/algo-runner.ts';
import { csDiagram, csDiagramNames } from '../src/utils/cs-diagrams.mjs';

const chapters = {
  '02': ['linked-list', 'matrix-pack', 'two-pointers', 'kmp', 'stack-apps', 'shared-stack', 'circular-queue'],
  '03': ['lcrs', 'complete-bt', 'threaded', 'traversals', 'rebuild', 'huffman'],
  '04': ['dfs', 'bfs', 'prim', 'kruskal', 'dijkstra', 'floyd', 'topo', 'aoe'],
  '05': ['search-basic', 'block-search', 'hash-table', 'bst', 'avl', 'rbt', 'btree', 'bplus'],
  '06': ['insertion-sort', 'shell-sort', 'bubble-sort', 'quick-sort', 'selection-sort', 'heap-sort', 'merge-sort', 'radix-sort', 'counting-sort', 'replacement-select', 'optimal-merge', 'loser-tree'],
};

test('41 algorithms are registered once', () => {
  assert.equal(algorithmList.length, 41);
  const ids = algorithmList.map((spec) => spec.id);
  assert.equal(new Set(ids).size, 41);
  assert.deepEqual(ids, Object.values(chapters).flat());
  assert.equal(algorithmList.filter((spec) => spec.chapter === '绪论').length, 0);
  for (const spec of algorithmList) {
    assert.equal(algorithmsHas(spec.id), true);
    const lines = spec.starterJs.split('\n').filter((line) => line.trim()).length;
    assert.ok(lines >= 15 && lines <= 50, `${spec.id} js ${lines}`);
    assert.ok(spec.referenceCpp.trim().length > 0, spec.id);
    assert.equal(spec.starterJs.includes('**'), false, spec.id);
    assert.ok(spec.cases.length >= 2 && spec.cases.length <= 3, spec.id);
  }
});

function algorithmsHas(id) {
  return algorithmList.some((spec) => spec.id === id);
}

test('short case rows stay on one line', () => {
  const formatted = formatCaseInput({
    n: 4,
    edges: [[0, 1, 1], [0, 2, 4], [1, 3, 6]],
    pre: ['A', 'B', 'D', 'E', 'C', 'F'],
    keys: [10, 20, 30],
  });
  assert.match(formatted, /\[0, 1, 1\]/);
  assert.match(formatted, /\["A", "B", "D", "E", "C", "F"\]/);
  assert.match(formatted, /\[10, 20, 30\]/);
  assert.equal(formatted.includes('\n      0'), false);
});

test('starter code passes every preset case', () => {
  for (const spec of algorithmList) {
    for (const item of spec.cases) {
      const args = spec.argOrder.map((key) => item.input[key]);
      const outcome = executeSync(spec.starterJs, spec.entry, args);
      assert.equal(outcome.ok, true, `${spec.id} ${item.name} ${outcome.error}`);
      assert.equal(deepEqual(outcome.value, item.expected), true, `${spec.id} ${item.name} ${JSON.stringify(outcome.value)}`);
    }
  }
});

test('sandbox stops loops, recursion, and syntax errors quickly', () => {
  const samples = [
    ['function f(){ while(true){} }', /熔断/],
    ['function f(){ return f(); }', /熔断/],
    ['function f( {', /./],
  ];
  for (const [code, pattern] of samples) {
    const started = performance.now();
    const outcome = executeSync(code, 'f', []);
    assert.ok(performance.now() - started < 100, code);
    assert.equal(outcome.ok, false);
    assert.match(outcome.error ?? '', pattern);
  }
});

test('every CS diagram is category A', () => {
  const names = csDiagramNames();
  assert.equal(names.length, 88);
  const fresh = names.filter((name) => name.startsWith('data-structures/'));
  assert.equal(fresh.length, 26);
  for (const name of names) {
    const themed = csDiagram(name);
    assert.equal(themed.category, 'A', name);
    assert.match(themed.markup, /<svg\b[^>]*\bwidth="[\d.]+"[^>]*\bheight="[\d.]+"/, name);
  }
});

const notes = {
  'cs-ds-overview': 0,
  'cs-ds-linear-lists': 7,
  'cs-ds-trees': 6,
  'cs-ds-graphs': 8,
  'cs-ds-searching': 8,
  'cs-ds-sorting': 12,
};
const built = 'dist/notes/cs-ds-overview/index.html';

test('built notes stay free of workbench leakage and raw math', { skip: !existsSync(built) }, () => {
  const oldNotes = readdirSync('dist/notes', { withFileTypes: true }).filter((entry) => entry.isDirectory() && !entry.name.startsWith('cs-ds-'));
  assert.ok(oldNotes.some((entry) => entry.name === 'cs-sys-overview'));
  assert.equal(oldNotes.length, 33);
  for (const entry of oldNotes) {
    const html = readFileSync(`dist/notes/${entry.name}/index.html`, 'utf8');
    assert.equal(html.includes('data-workbench') || html.includes('AlgoWorkbench') || html.includes('algo-runner'), false, entry.name);
  }
  for (const [note, benches] of Object.entries(notes)) {
    const html = readFileSync(`dist/notes/${note}/index.html`, 'utf8');
    const prose = html.replace(/<span class="katex-mathml">[\s\S]*?<\/span>/g, '');
    assert.equal(/<math[\s>]/.test(prose), false, note);
    assert.equal(html.includes('katex-error'), false, note);
    assert.equal(html.includes('base64'), false, note);
    assert.equal(html.includes('**'), false, note);
    assert.equal((html.match(/data-workbench/g) ?? []).length, benches, note);
  }
});
