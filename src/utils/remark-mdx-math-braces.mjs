// MDX parses raw braces as expressions, so notes store LaTeX braces as entities.
// micromark-extension-math copies the raw source into both `value` and the
// hast children rehype-katex reads. Restore the braces in both places.
const mathNodes = new Set(['math', 'inlineMath']);

function decodeBraces(value) {
  return value.replace(/&#123;/g, '{').replace(/&#125;/g, '}');
}

function decodeNode(node) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.value === 'string' && node.value.includes('&#12')) node.value = decodeBraces(node.value);
  if (Array.isArray(node.children)) node.children.forEach(decodeNode);
  if (Array.isArray(node.data?.hChildren)) node.data.hChildren.forEach(decodeNode);
}

export default function remarkMdxMathBraces() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'text' || mathNodes.has(node.type)) decodeNode(node);
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
