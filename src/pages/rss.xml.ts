import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { noteUrl, publishedNotes } from '@/lib/notes';
import { categories, site } from '@/site.config';
import { buildTaxonomy, topicsByNote } from '@/utils/taxonomy';

export const GET: APIRoute = async ({ site: origin }) => {
  const notes = await publishedNotes();
  const topics = topicsByNote(buildTaxonomy(notes));
  return rss({
    title: site.name,
    description: site.description,
    site: origin!,
    customData: '<language>zh-CN</language>',
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      link: noteUrl(note),
      categories: [...new Set([categories[note.data.category].name, topics.get(note.id)!.name, ...note.data.tags])],
    })),
  });
};
