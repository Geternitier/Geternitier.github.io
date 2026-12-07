import type { Note } from '@/lib/notes';
import { categories, categoryKeys, topics, type Category } from '@/site.config';

export function categoryUrl(category: Category) {
  return '/categories/' + category + '/';
}

export function topicUrl(category: Category, slug: string) {
  return categoryUrl(category) + encodeURIComponent(slug) + '/';
}

function labelFromSlug(slug: string) {
  return slug.replace(/[-_]+/g, ' ').replace(/(^| )([a-z])/g, (_, space, initial) => space + initial.toUpperCase());
}

function noteTopic(note: Note) {
  // The source path still identifies the topic when frontmatter keeps a legacy URL.
  const relativePath = note.filePath?.replaceAll('\\', '/').replace(/^.*?src\/content\/notes\//, '') ?? note.id;
  const parts = relativePath.split('/');
  const topicDir = parts.length >= 3 ? parts[1] : undefined;
  const { category, topic, topicSlug } = note.data;
  const nameSlug = topic?.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  const slug = topicSlug ?? topicDir ?? (nameSlug || 'general');
  const meta = Object.hasOwn(topics, slug) ? topics[slug] : undefined;

  return {
    slug,
    name: topic ?? meta?.name ?? labelFromSlug(slug),
    english: meta?.english,
    description: meta?.description,
    url: topicUrl(category, slug),
  };
}

export function chapterOrder(note: Note) {
  const number = Number((note.filePath ?? note.id).split(/[\\/]/).at(-1)?.match(/^(\d+)[-_]/)?.[1]);
  return note.data.order ?? (Number.isSafeInteger(number) && number > 0 ? number : undefined);
}

export function updatedAt(note: Note) {
  return note.data.updated ?? note.data.date;
}

export function compareChapters(a: Note, b: Note) {
  const first = chapterOrder(a) ?? Number.POSITIVE_INFINITY;
  const second = chapterOrder(b) ?? Number.POSITIVE_INFINITY;
  if (first !== second) return first - second;
  return a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id);
}

type Topic = ReturnType<typeof noteTopic> & { notes: Note[] };

export function buildTaxonomy(notes: Note[]) {
  const grouped = new Map<Category, Map<string, Topic>>();
  for (const note of notes) {
    if (note.data.draft) continue;
    const { category } = note.data;
    const meta = noteTopic(note);
    const categoryTopics = grouped.get(category) ?? new Map<string, Topic>();
    grouped.set(category, categoryTopics);

    const topic = categoryTopics.get(meta.slug);
    if (topic) {
      if (note.data.topic && !topic.notes.some((member) => member.data.topic)) topic.name = meta.name;
      topic.notes.push(note);
    } else {
      categoryTopics.set(meta.slug, { ...meta, notes: [note] });
    }
  }

  return categoryKeys.flatMap((category) => {
    const categoryTopics = grouped.get(category);
    if (!categoryTopics) return [];
    const activeTopics = [...categoryTopics.values()].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    for (const topic of activeTopics) topic.notes.sort(compareChapters);
    return [{
      category,
      ...categories[category],
      url: categoryUrl(category),
      topics: activeTopics,
      count: activeTopics.reduce((total, topic) => total + topic.notes.length, 0),
    }];
  });
}

export type Taxonomy = ReturnType<typeof buildTaxonomy>;

export function topicsByNote(taxonomy: Taxonomy) {
  const index = new Map<string, Topic>();
  for (const domain of taxonomy) {
    for (const topic of domain.topics) {
      for (const note of topic.notes) index.set(note.id, topic);
    }
  }
  return index;
}
