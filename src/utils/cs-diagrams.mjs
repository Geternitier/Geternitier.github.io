import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const publicRoot = join(process.cwd(), 'public', 'images', 'cs');
const diagramName = /^[a-z][a-z0-9-]*\/fig-[\d-]+\.svg$/;

// The drawings export labels as <use> glyphs and contours as <path>.
// A color can mean a surface on a path and a foreground on a label.
const surfaces = {
  // DRAM Precision Schematic (docs/diagram-style-guide.md)
  '#fefeff': '#171a1f',
  '#f7faff': '#15171b',
  '#f1f4fa': '#1d2026',
  '#f6f9ff': '#191b1f',
  '#eef2ff': '#30291f',
  '#ecf1fb': '#2c251c',
  '#edf7f5': '#182c29',
  '#fdf4f0': '#34221f',
  '#fbf6eb': '#30291f',
  '#ffffff': '#191c21', '#f8fafc': '#23272d', '#f1f5f9': '#262b32', '#cbd5e1': '#484f5a',
  '#eff6ff': '#233245', '#f5faff': '#202b39', '#f6faff': '#202b39', '#f7fbff': '#1d2734',
  '#e0e9fc': '#2b3d54', '#cfddfb': '#344961', '#c2d3f9': '#3b5270', '#bed0f9': '#405675',
  '#f0fdfa': '#1c3433', '#f5fefc': '#1b2d2c', '#bbe1de': '#2a4c47', '#b6dfdb': '#2b504a',
  '#fffbeb': '#392e20', '#fffcf0': '#30291f', '#fffcf2': '#28241e', '#f3d3af': '#533e24', '#f4d6b4': '#594225',
  '#fff1f2': '#3d292e', '#f5f3ff': '#302a3c',
  '#f8fbff': '#1d2734', '#f9fbff': '#202b39', '#fbfcfd': '#23272d',
  '#f8fefc': '#1b2d2c', '#fffdf4': '#28241e',
};

const foreground = {
  // DRAM Precision Schematic (docs/diagram-style-guide.md)
  '#dce6fa': '#3d3b37',
  '#b6c5fc': '#786342',
  '#354fc8': '#e4c38a',
  '#4d6bfe': '#dcb673',
  '#34579a': '#9dbddf',
  '#166e61': '#90c8b5',
  '#994a34': '#e4a28a',
  '#9a5b13': '#dcb673',
  '#111827': '#f3efe6',
  '#374151': '#dad7d0',
  '#626d80': '#a7a7a9',
  '#1e293b': '#e7e1d7', '#263244': '#dad7d0', '#404958': '#b7b3ac', '#4b5462': '#c3bcae',
  '#565f6c': '#bcb7af', '#616976': '#aeb3be', '#64748b': '#acb4be', '#6d7480': '#a5aab4',
  '#8390a2': '#8794a6', '#adb5bf': '#707981', '#b7c0ca': '#727c85',
  '#cbd5e1': '#626e80', '#d5dde7': '#667181',
  '#1a45a5': '#9dbfeb', '#1e40af': '#a7c6f0', '#1e4fbc': '#9abef4', '#1f54c8': '#9cbdf4',
  '#2159d3': '#a2c2ee', '#2563eb': '#9bbcf2', '#467aee': '#8baee9', '#5c8af0': '#7696c8',
  '#6692f1': '#7798c7', '#719af2': '#7ea1ce', '#7ca1f3': '#7690b6', '#87a9f4': '#899ec1', '#9db9f6': '#8299ba',
  '#0a766d': '#8ccfbd', '#0b7e74': '#86cfb9', '#0c857a': '#88cfbc', '#0d9488': '#7cc9b6',
  '#4aafa6': '#7cbab0', '#56b4ac': '#6fa79f', '#92cfc9': '#809f98',
  '#b86505': '#e9bc7a', '#c36b05': '#e5b46e', '#d97706': '#dcb673', '#e39944': '#b68f5f',
  '#bf193d': '#f4a2ac', '#ca1a41': '#f3a4ad', '#e11d48': '#eca0ac', '#e85676': '#c98797', '#ea617f': '#bd7d8d',
  '#6931c9': '#ceb5eb', '#7034d5': '#ceb0f2', '#7c3aed': '#c7adf3', '#9d6bf2': '#9c83bf',
  '#6ebfb8': '#8fc9c2', '#b089f4': '#c3b0e4', '#e4a051': '#e0b06a', '#e8ad6a': '#e6c48a',
};

const lightLabels = { '#ffffff': '#f5e9cc', '#eff6ff': '#e3edff', '#d5dde7': '#d5dde7' };

// The filled accent paths carry light labels or form solid arrowheads.
const solid = {
  '#1e293b': '#4f412d', '#2563eb': '#3e5984', '#0d9488': '#285c53', '#e11d48': '#794353',
  '#7c3aed': '#5a4477', '#d97706': '#644b2b',
};

const labels = new Set(['use', 'text', 'tspan']);
const paintable = new Set([...labels, 'path', 'rect', 'line', 'circle', 'ellipse', 'polygon', 'polyline', 'marker']);
const supportedElements = new Set(['svg', 'defs', 'g', 'clipPath', 'title', 'desc', ...paintable]);

function colorRules(source) {
  const rules = new Set();
  for (const tag of source.matchAll(/<([a-z][\w:.-]*)\b[^>]*>/gi)) {
    const [, element] = tag;
    if (!supportedElements.has(element) || /\sstyle\s*=/i.test(tag[0])) return;
    for (const [, property, , original] of tag[0].matchAll(/\s(fill|stroke)\s*=\s*(["'])(.*?)\2/g)) {
      if (original === 'none') continue;
      if (!paintable.has(element)) return;
      const color = original.toLowerCase();
      const replacement = property === 'stroke'
        ? foreground[color]
        : labels.has(element) ? (lightLabels[color] ?? foreground[color])
          : (surfaces[color] ?? solid[color] ?? foreground[color]);
      if (!replacement) return;
      rules.add(`${element}[${property}="${original}"]{${property}:${replacement}}`);
    }
  }
  if (rules.size) return [...rules].sort().join('\n');
}

function themeDiagram(source) {
  const rules = colorRules(source);
  const category = rules ? 'A' : 'C';
  // Tone the whole drawing when its palette cannot be interpreted safely.
  const css = rules ?? 'svg{filter:brightness(.91) sepia(.08)}';
  const markup = source.replace(/<svg\b[^>]*>/, `$&\n<style>@media (prefers-color-scheme:dark){\n${css}\n}</style>`);
  return { category, markup };
}

export function csDiagram(name) {
  if (!diagramName.test(name)) throw new Error(`Invalid CS diagram path: ${name}`);
  return themeDiagram(readFileSync(join(publicRoot, name), 'utf8'));
}

export function csDiagramNames() {
  return readdirSync(publicRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name }) => readdirSync(join(publicRoot, name)).map((file) => `${name}/${file}`))
    .filter((name) => diagramName.test(name))
    .sort();
}

export default function rehypeCsDiagrams() {
  return (tree) => {
    function visit(node) {
      const properties = node.properties;
      const origin = '/images/cs/';
      if (node.tagName === 'img' && typeof properties?.src === 'string' && properties.src.startsWith(origin)) {
        const name = properties.src.slice(origin.length);
        const { category, markup } = csDiagram(name);
        properties.dataDiagram = category;
        // Reserve the drawing's space before it loads, including on deep links.
        const size = markup.match(/<svg\b[^>]*\bwidth="([\d.]+)"[^>]*\bheight="([\d.]+)"/);
        if (size) {
          properties.width = Math.round(Number(size[1]));
          properties.height = Math.round(Number(size[2]));
        }
        properties.src = '/images/cs-themed/' + name;
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
