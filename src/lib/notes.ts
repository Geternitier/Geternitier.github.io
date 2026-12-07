import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryKeys, type Category } from '@/site.config';

export type Note = CollectionEntry<'notes'>;

export async function publishedNotes(category?: Category) {
  const notes = await getCollection('notes', (note) =>
    !note.data.draft && (category === undefined || note.data.category === category),
  );
  return notes.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function categoriesWithNotes(notes: Note[]) {
  return categoryKeys
    .map((category) => ({ category, notes: notes.filter((note) => note.data.category === category) }))
    .filter(({ notes }) => notes.length > 0);
}

export function noteUrl(note: Note) {
  return '/notes/' + note.id.split('/').map(encodeURIComponent).join('/') + '/';
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function readingStats(note: Note) {
  const prose = (note.body ?? '')
    .replace(/^```[^\n]*\n[\s\S]*?^```.*$/gm, ' ')
    .replace(/^~~~[^\n]*\n[\s\S]*?^~~~.*$/gm, ' ')
    .replace(/\$\$[\s\S]*?\$\$|\$[^\n$]+\$/g, ' ')
    .replace(/^\s*(?:import|export)\s+.*$/gm, ' ')
    .replace(/\]\([^)]*\)|<\/?[A-Za-z][^>]*>/g, ' ');
  const han = prose.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = prose.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return { count: han + words, minutes: Math.max(1, Math.ceil(han / 350 + words / 200)) };
}
