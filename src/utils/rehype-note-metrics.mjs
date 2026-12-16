const proseBreaks = new Set([
  'address', 'article', 'aside', 'blockquote', 'br', 'caption', 'dd', 'details', 'div', 'dl', 'dt',
  'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li',
  'main', 'nav', 'ol', 'p', 'section', 'summary', 'table', 'td', 'th', 'tr', 'ul',
]);
const nonProse = new Set(['pre', 'script', 'style', 'svg', 'template']);
const hanCharacters = /\p{Script=Han}/gu;
const wordSegmenter = new Intl.Segmenter('en', { granularity: 'word' });

// Astro owns the slug. Its flattened text includes both MathML and HTML,
// so keep a separate, readable label for navigation.
function headingText(node, readable = true) {
  if (node.type === 'text') return node.value;
  const props = node.properties ?? {};
  if (readable) {
    if (props.className?.includes('katex')) {
      const math = node.children.find((child) => child.properties?.className?.includes('katex-mathml'));
      const semantics = math?.children[0]?.children[0];
      const annotation = semantics?.children?.find((child) => child.tagName === 'annotation');
      return annotation ? headingText(annotation) : headingText(math ?? node, false);
    }
    if (props.hidden || String(props.ariaHidden) === 'true' || 'dataFootnoteRef' in props) return '';
    if (node.tagName === 'img') return props.alt ?? '';
  }
  return node.children?.map((child) => headingText(child, readable)).join('') ?? '';
}

export default function rehypeNoteMetrics() {
  return (tree, file) => {
    let formulas = 0;
    let subarrays = 0;
    let nextWordline = 0;
    let nextColumn = 0;
    let sa = null;
    let wl = null;
    const rowAddresses = [];
    const colAddresses = [];
    const headingOrder = [];
    const numbered = (prefix, n) => prefix + String(n).padStart(2, '0');

    function collectHeading(node) {
      const depth = Number(node.tagName[1]);
      const index = headingOrder.length;
      const parentIndex = depth === 2 ? null : depth === 3 ? sa : wl ?? sa;
      if (depth === 2) {
        sa = index;
        wl = null;
        nextWordline = 0;
      } else if (depth === 3) wl = index;
      if (depth !== 4) nextColumn = 0;
      const code = depth === 2 ? 'SA' + subarrays++ :
        depth === 3 ? numbered('WL', nextWordline++) : numbered('C', nextColumn++);
      const parent = parentIndex === null ? null : rowAddresses[headingOrder[parentIndex].slot];
      const address = parent ? parent.address + '·' + code : code;
      const columns = depth === 4;
      node.properties[columns ? 'dataColCode' : 'dataRowCode'] = code;
      const slot = (columns ? colAddresses : rowAddresses).push({ code, address }) - 1;
      headingOrder.push({
        depth, parentIndex, slot, source: columns ? 'col' : 'row',
        label: headingText(node).replace(/\s+/gu, ' ').trim(),
        textKey: headingText(node, false),
        idIfAssigned: node.properties.id,
      });
    }
    const prose = [];
    let workbenches = 0;

    function visit(node, blocked = false) {
      const tag = node.tagName || node.name;
      const conceal = blocked || tag === 'pre' || tag === 'code';
      if (tag === 'AlgoWorkbench') {
        if (!conceal) workbenches++;
        return;
      }
      const properties = node.properties ?? {};
      const classes = properties.className ?? [];
      if (classes.includes('katex') || classes.includes('katex-error')) {
        formulas++;
        prose.push(' ');
        return;
      }
      if (properties.id === 'footnote-label') return;
      if (/^h[234]$/.test(node.tagName)) collectHeading(node);
      if (properties.hidden || properties.ariaHidden === 'true' || properties.ariaHidden === true
        || 'dataFootnoteRef' in properties || 'dataFootnoteBackref' in properties) return;
      if (nonProse.has(node.tagName)) {
        prose.push(' ');
        return;
      }
      if (node.type === 'text') prose.push(node.value);
      const separatesProse = proseBreaks.has(node.tagName);
      if (separatesProse) prose.push(' ');
      node.children?.forEach((child) => visit(child, conceal));
      if (separatesProse) prose.push(' ');
    }

    visit(tree);
    const text = prose.join('').normalize('NFKC');
    const han = text.match(hanCharacters)?.length ?? 0;
    let words = 0;
    for (const { segment, isWordLike } of wordSegmenter.segment(text.replace(hanCharacters, ' '))) {
      if (isWordLike && /[\p{Script=Latin}\p{N}]/u.test(segment)) words++;
    }
    const astroData = file.data.astro ?? (file.data.astro = { frontmatter: {} });
    astroData.frontmatter ??= {};
    astroData.frontmatter.dramMetrics = {
      formulas,
      words: han + words,
      minutes: Math.max(1, Math.ceil(han / 350 + words / 200)),
      workbenches,
      subarrays,
      wordlines: rowAddresses.length - subarrays,
      columns: colAddresses.length,
      rowAddresses, colAddresses, headingOrder,
    };
  };
}
