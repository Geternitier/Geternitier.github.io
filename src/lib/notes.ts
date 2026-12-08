import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { MarkdownHeading } from 'astro';
import { wordline } from '@/utils/rehype-note-metrics.mjs';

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
}

export type NoteRow = MarkdownHeading & { code: string };

export async function renderNote(note: Note) {
  const { Content, headings, remarkPluginFrontmatter } = await render(note);
  const rows: NoteRow[] = headings
    .filter(({ depth, slug }) => (depth === 2 || depth === 3) && slug !== 'footnote-label')
    .map((heading, index) => ({ ...heading, code: wordline(index) }));
  const metrics = remarkPluginFrontmatter.dramMetrics as NoteMetrics | undefined;
  if (!metrics) throw new Error(`Missing reading metrics for ${notePath(note)}`);
  return { Content, rows, metrics };
}
