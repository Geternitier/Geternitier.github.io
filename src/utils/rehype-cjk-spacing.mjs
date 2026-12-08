import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeRaw from 'rehype-raw';

const han = '[\u4e00-\u9fff\u3400-\u4dbf]';
const ascii = '[A-Za-z0-9]';
const hanBeforeAscii = new RegExp(han + '(?=' + ascii + ')', 'gu');
const asciiBeforeHan = new RegExp(ascii + '(?=' + han + ')', 'gu');
const mixedBoundary = new RegExp('^(?:' + han + ascii + '|' + ascii + han + ')$', 'u');
const wordCharacter = new RegExp('^(?:' + han + '|' + ascii + ')$', 'u');
const math = Symbol('inline math');
const boundary = { first: '', last: '' };

const inlineTags = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'cite', 'del', 'dfn', 'em', 'i',
  'ins', 'mark', 's', 'small', 'span', 'strong', 'sub', 'sup', 'u',
]);
const protectedInlineTags = new Set(['code', 'kbd', 'samp', 'var']);
const protectedTags = new Set(['pre', 'svg']);
const invisibleTags = new Set(['script', 'style', 'template']);
const assignHeadingIds = rehypeHeadingIds();
const parseRawHtml = rehypeRaw();

function needsSpace(left, right) {
  if (!left || !right || (left === math && right === math)) return false;
  if (left === math) return wordCharacter.test(right);
  if (right === math) return wordCharacter.test(left);
  return mixedBoundary.test(left + right);
}

function textEdges(text) {
  return text ? { first: text[0], last: text.at(-1) } : undefined;
}

function protectedText(node) {
  if (node.type === 'text') return node.value;
  if (node.type !== 'element' || protectedTags.has(node.tagName) || invisibleTags.has(node.tagName)) return '';
  if (node.tagName === 'br') return ' ';
  return node.children.map(protectedText).join('');
}

function spaceChildren(parent) {
  const children = [];
  let edges;
  for (const child of parent.children) {
    const next = spaceNode(child);
    if (next) {
      if (needsSpace(edges?.last, next.first)) children.push({ type: 'text', value: ' ' });
      edges = { first: edges?.first ?? next.first, last: next.last };
    }
    children.push(child);
  }
  parent.children = children;
  return edges;
}

function spaceNode(node) {
  if (node.type === 'text') {
    node.value = node.value.replace(hanBeforeAscii, '$& ').replace(asciiBeforeHan, '$& ');
    return textEdges(node.value);
  }
  if (node.type === 'comment') return;
  if (node.type !== 'element') return boundary;

  const classes = node.properties.className ?? [];
  if (node.properties.hidden || invisibleTags.has(node.tagName) || classes.includes('katex-mathml')) return;
  if (classes.includes('katex-display')) return boundary;
  if (node.tagName === 'span' && classes.includes('katex')) return { first: math, last: math };
  if (classes.includes('katex') || protectedTags.has(node.tagName)) return boundary;
  if (protectedInlineTags.has(node.tagName)) return textEdges(protectedText(node));

  // Inline descendants pass visible edges to their parent. Block boundaries stop a run.
  const edges = spaceChildren(node);
  return inlineTags.has(node.tagName) ? edges : boundary;
}

export default function rehypeCjkSpacing() {
  return (tree, file) => {
    // Preserve existing anchor IDs before Astro collects the spaced heading labels.
    assignHeadingIds(tree, file);
    // Astro parses raw HTML later; do it here so inline tags participate in spacing.
    // MDX already represents JSX separately and must retain those nodes.
    const root = file.history[0]?.endsWith('.mdx') ? tree : parseRawHtml(tree, file);
    spaceChildren(root);
    return root;
  };
}
