import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { publishedNotes } from '@/lib/notes';
import { site } from '@/site.config';
import { banksByNote, buildTaxonomy } from '@/utils/taxonomy';

export const GET: APIRoute = async ({ site: origin }) => {
  const notes = await publishedNotes();
  const directory = banksByNote(buildTaxonomy(notes));
  return rss({
    title: site.name,
    description: site.description,
    site: origin!,
    customData: '<language>zh-CN</language>',
    items: notes.map((note) => {
      const { rank, chip, bank } = directory.get(note.id)!;
      return {
        title: note.data.title,
        description: note.data.description,
        pubDate: note.data.date,
        link: bank.url,
        categories: [...new Set([rank.name, chip.name, ...note.data.tags])],
      };
    }),
  });
};
