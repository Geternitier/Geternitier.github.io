import type { APIRoute } from 'astro';
import { publishedNotes, renderNote } from '@/lib/notes';
import type { SearchEntry } from '@/lib/search';
import { banksByNote, buildTaxonomy } from '@/utils/taxonomy';

export const GET: APIRoute = async () => {
  const notes = await publishedNotes();
  const directory = banksByNote(buildTaxonomy(notes));
  const entries: SearchEntry[] = await Promise.all(notes.map(async (note) => {
    const { rank, chip, bank } = directory.get(note.id)!;
    const { address, rankCode, chipCode, bankCode, url } = bank;
    const { metrics, rows } = await renderNote(note);
    return {
      title: note.data.title,
      description: note.data.description,
      url,
      words: metrics.words,
      category: rank.name,
      topic: chip.name,
      tags: note.data.tags,
      sections: rows.map(({ slug, text }) => ({ slug, text })),
      body: (note.body ?? '').replace(/\s+/g, ' ').trim(),
      address, rankCode, chipCode, bankCode,
    };
  }));
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
