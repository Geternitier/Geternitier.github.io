import type { APIRoute } from 'astro';
import { categories } from '@/site.config';
import { noteUrl, publishedNotes } from '@/lib/notes';
import type { SearchEntry } from '@/lib/search';
import { buildTaxonomy, topicsByNote } from '@/utils/taxonomy';

export const GET: APIRoute = async () => {
  const notes = await publishedNotes();
  const topics = topicsByNote(buildTaxonomy(notes));
  const entries: SearchEntry[] = notes.map((note) => ({
    title: note.data.title,
    description: note.data.description,
    url: noteUrl(note),
    category: categories[note.data.category].name,
    topic: topics.get(note.id)!.name,
    tags: note.data.tags,
    body: (note.body ?? '').replace(/\s+/g, ' ').trim(),
  }));
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
