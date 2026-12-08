import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { MarkdownHeading } from 'astro';

export type Note = CollectionEntry<'notes'>;

export async function publishedNotes() {
  const notes = await getCollection('notes', (note) => !note.data.draft);
  return notes.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function notePath(note: Note) {
  return note.filePath?.replaceAll('\\', '/').replace(/^.*?src\/content\/notes\//, '') ?? note.id;
}

export function noteUrl(note: Note) {
  return '/notes/' + note.id.split('/').map(encodeURIComponent).join('/') + '/';
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

interface NoteMetrics {
  formulas: number;
  words: number;
  minutes: number;
  subarrays: number;
  wordlines: number;
  rowAddresses: RowAddress[];
}

interface RowAddress {
  code: string;
  address: string;
}

export type NoteRow = MarkdownHeading & RowAddress;

export async function renderNote(note: Note) {
  const { Content, headings, remarkPluginFrontmatter } = await render(note);
  const metrics = remarkPluginFrontmatter.dramMetrics as NoteMetrics | undefined;
  if (!metrics) throw new Error(`Missing reading metrics for ${notePath(note)}`);
  // The rehype plugin and Astro collect the same headings in document order.
  const rows: NoteRow[] = headings
    .filter(({ depth, slug }) => (depth === 2 || depth === 3) && slug !== 'footnote-label')
    .map((heading, index) => ({ ...heading, ...metrics.rowAddresses[index] }));
  return { Content, rows, metrics };
}
