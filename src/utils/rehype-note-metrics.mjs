const proseBreaks = new Set([
  'address', 'article', 'aside', 'blockquote', 'br', 'caption', 'dd', 'details', 'div', 'dl', 'dt',
  'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li',
  'main', 'nav', 'ol', 'p', 'section', 'summary', 'table', 'td', 'th', 'tr', 'ul',
]);
const nonProse = new Set(['pre', 'script', 'style', 'svg', 'template']);
const hanCharacters = /\p{Script=Han}/gu;
const wordSegmenter = new Intl.Segmenter('en', { granularity: 'word' });

export default function rehypeNoteMetrics() {
  return (tree, file) => {
    let formulas = 0;
    let subarrays = 0;
    let nextWordline = 0;
    let subarray;
    const rowAddresses = [];
    const prose = [];

    function visit(node) {
      const properties = node.properties ?? {};
      const classes = properties.className ?? [];
      if (classes.includes('katex') || classes.includes('katex-error')) {
        formulas++;
        prose.push(' ');
        return;
      }
      if (properties.id === 'footnote-label') return;
      if (node.tagName === 'h2' || node.tagName === 'h3') {
        if (node.tagName === 'h2') {
          subarray = 'SA' + subarrays++;
          nextWordline = 0;
          node.properties.dataRowCode = subarray;
          rowAddresses.push({ code: subarray, address: subarray });
        } else {
          const code = 'WL' + String(nextWordline++).padStart(2, '0');
          node.properties.dataRowCode = code;
          rowAddresses.push({ code, address: subarray ? `${subarray}·${code}` : code });
        }
      }
      if (properties.hidden || properties.ariaHidden === 'true' || properties.ariaHidden === true
        || 'dataFootnoteRef' in properties || 'dataFootnoteBackref' in properties) return;
      if (nonProse.has(node.tagName)) {
        prose.push(' ');
        return;
      }
      if (node.type === 'text') prose.push(node.value);
      const separatesProse = proseBreaks.has(node.tagName);
      if (separatesProse) prose.push(' ');
      node.children?.forEach(visit);
      if (separatesProse) prose.push(' ');
    }

    visit(tree);
    const text = prose.join('').normalize('NFKC');
    const han = text.match(hanCharacters)?.length ?? 0;
    let words = 0;
    for (const { segment, isWordLike } of wordSegmenter.segment(text.replace(hanCharacters, ' '))) {
      if (isWordLike && /[\p{Script=Latin}\p{N}]/u.test(segment)) words++;
    }
    file.data.astro.frontmatter.dramMetrics = {
      formulas,
      words: han + words,
      minutes: Math.max(1, Math.ceil(han / 350 + words / 200)),
      subarrays,
      wordlines: rowAddresses.length - subarrays,
      rowAddresses,
    };
  };
}
