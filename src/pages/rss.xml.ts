import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { noteUrl, publishedNotes } from '@/lib/notes';
import { categories, site } from '@/site.config';

export const GET: APIRoute = async ({ site: origin }) => rss({
  title: site.name,
  description: site.description,
  site: origin!,
  customData: '<language>zh-CN</language>',
  items: (await publishedNotes()).map((note) => ({
    title: note.data.title,
    description: note.data.description,
    pubDate: note.data.date,
    link: noteUrl(note),
    categories: [categories[note.data.category].name, ...note.data.tags],
  })),
});
