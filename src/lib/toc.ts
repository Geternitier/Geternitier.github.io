import type { MarkdownHeading } from 'astro';

type Address = { code: string; address: string };
type HeadingRef = {
  depth: 2 | 3 | 4;
  source: 'row' | 'col';
  slot: number;
  parentIndex: number | null;
  label: string;
  textKey: string;
  idIfAssigned?: string;
};

export interface TocMetrics {
  subarrays: number;
  wordlines: number;
  columns: number;
  rowAddresses: Address[];
  colAddresses: Address[];
  headingOrder: HeadingRef[];
}

export type TocEntry = MarkdownHeading & Address & {
  parentIndex: number | null;
  children: number[];
};

export function buildToc(headings: MarkdownHeading[], metrics: TocMetrics): TocEntry[] {
  const ordered = headings.filter(({ depth, slug }) => depth >= 2 && depth <= 4 && slug !== 'footnote-label');
  const { headingOrder, rowAddresses, colAddresses } = metrics;
  if (ordered.length !== headingOrder.length || ordered.length !== rowAddresses.length + colAddresses.length) {
    throw new Error('Heading count does not match note metrics');
  }
  const entries: TocEntry[] = [];
  const slugs = new Set<string>();
  const addresses = new Set<string>();
  let sa: number | null = null;
  let wl: number | null = null;
  for (const [index, { depth, slug, text }] of ordered.entries()) {
    const ref = headingOrder[index];
    const { parentIndex, idIfAssigned, source, slot } = ref;
    const value = (source === 'col' ? colAddresses : rowAddresses)[slot];
    const expected = depth === 2 ? null : depth === 3 ? sa : wl ?? sa;
    if (!slug || slugs.has(slug) || (idIfAssigned != null && idIfAssigned !== slug)
        || ref.depth !== depth || parentIndex !== expected || !value || addresses.has(value.address)
        || (source === 'col') !== (depth === 4)
        || (text !== ref.textKey && text.replaceAll('${', '{') !== ref.textKey)) {
      throw new Error(`Inconsistent heading at ${index}: ${slug}`);
    }
    if (depth === 2) {
      sa = index;
      wl = null;
    } else if (depth === 3) wl = index;
    if (parentIndex !== null) entries[parentIndex].children.push(index);
    else if (depth !== 2) console.warn(`Heading without parent: ${slug}`);
    slugs.add(slug);
    addresses.add(value.address);
    entries.push({ ...value, depth, slug, text: ref.label, parentIndex, children: [] });
  }
  return entries;
}
