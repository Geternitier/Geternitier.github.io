export default function rehypeNoteMetrics() {
  return (tree, file) => {
    let formulas = 0;
    let subarrays = 0;
    let nextWordline = 0;
    let subarray;
    const rowAddresses = [];
    const prose = [];

    function visit(node) {
      const classes = node.properties?.className ?? [];
      if (classes.includes('katex') || classes.includes('katex-error')) {
        formulas++;
        return;
      }
      if ((node.tagName === 'h2' || node.tagName === 'h3') && node.properties.id !== 'footnote-label') {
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
      if (['pre', 'code', 'script', 'style'].includes(node.tagName)) return;
      if (node.type === 'text') prose.push(node.value);
      node.children?.forEach(visit);
    }

    visit(tree);
    const text = prose.join(' ');
    const han = text.match(/\p{Script=Han}/gu)?.length ?? 0;
    const words = text.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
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
