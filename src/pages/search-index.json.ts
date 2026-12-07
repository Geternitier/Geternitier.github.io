import type { APIRoute } from 'astro';
import { categories } from '@/site.config';
import { noteUrl, publishedNotes } from '@/lib/notes';
import type { SearchEntry } from '@/lib/search';

export const GET: APIRoute = async () => {
  const entries: SearchEntry[] = (await publishedNotes()).map((note) => ({
    title: note.data.title,
    description: note.data.description,
    url: noteUrl(note),
    category: categories[note.data.category].name,
    tags: note.data.tags,
    body: (note.body ?? '').replace(/\s+/g, ' ').trim(),
  }));
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
