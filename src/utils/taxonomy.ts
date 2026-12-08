import { notePath, noteUrl, type Note } from '@/lib/notes';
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

function noteCategory(note: Note): Category {
  const parts = notePath(note).split('/');
  const directory = parts.length >= 2 ? categoryKeys.find((key) => key === parts[0]) : undefined;
  const category = note.data.category ?? directory;
  if (category) return category;
  throw new Error(`Unknown Rank for ${notePath(note)}: use a configured category directory or frontmatter category.`);
}

function noteTopic(note: Note, category: Category) {
  const parts = notePath(note).split('/');
  const topicDir = parts.length >= 3 ? parts[1] : undefined;
  const { topic, topicSlug } = note.data;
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

export function updatedAt(note: Note) {
  return note.data.updated ?? note.data.date;
}

function compareChapters(a: Note, b: Note) {
  const first = a.data.order ?? Number.POSITIVE_INFINITY;
  const second = b.data.order ?? Number.POSITIVE_INFINITY;
  if (first !== second) return first - second;
  return a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id);
}

type TopicGroup = ReturnType<typeof noteTopic> & { notes: Note[] };
const topicOrder = Object.keys(topics);

export function buildTaxonomy(notes: Note[]) {
  const grouped = new Map<Category, Map<string, TopicGroup>>();
  for (const note of notes) {
    if (note.data.draft) continue;
    const category = noteCategory(note);
    const meta = noteTopic(note, category);
    const categoryTopics = grouped.get(category) ?? new Map<string, TopicGroup>();
    grouped.set(category, categoryTopics);

    const topic = categoryTopics.get(meta.slug);
    if (topic) {
      if (note.data.topic && !topic.notes.some((member) => member.data.topic)) topic.name = meta.name;
      topic.notes.push(note);
    } else {
      categoryTopics.set(meta.slug, { ...meta, notes: [note] });
    }
  }

  return categoryKeys.filter((category) => grouped.has(category)).map((category, rankIndex) => {
    const rankCode = 'RK' + rankIndex;
    const activeTopics = [...grouped.get(category)!.values()].sort((a, b) => {
      const aIndex = topicOrder.indexOf(a.slug);
      const bIndex = topicOrder.indexOf(b.slug);
      return (aIndex < 0 ? topicOrder.length : aIndex) - (bIndex < 0 ? topicOrder.length : bIndex)
        || a.slug.localeCompare(b.slug, 'en');
    });
    const chips = activeTopics.map(({ notes: members, ...meta }, chipIndex) => {
      const chipCode = 'CHP' + chipIndex;
      const banks = members.sort(compareChapters).map((note, bankIndex) => {
        const bankCode = 'BK' + String(bankIndex + 1).padStart(2, '0');
        return {
          note, rankCode, chipCode, bankCode,
          address: [rankCode, chipCode, bankCode].join('·'),
          url: noteUrl(note),
          updated: updatedAt(note),
        };
      });
      return { ...meta, chipCode, banks };
    });
    return {
      category, ...categories[category], rankCode, url: categoryUrl(category), chips,
      count: chips.reduce((total, chip) => total + chip.banks.length, 0),
    };
  });
}

export type Taxonomy = ReturnType<typeof buildTaxonomy>;
export type Rank = Taxonomy[number];
export type Chip = Rank['chips'][number];
export type Bank = Chip['banks'][number];

export function banksByNote(taxonomy: Taxonomy) {
  return new Map(taxonomy.flatMap((rank) => rank.chips.flatMap((chip) =>
    chip.banks.map((bank) => [bank.note.id, { rank, chip, bank }] as const),
  )));
}

export interface BusSegment {
  label: string;
  href: string;
}

export function addressBus(rank?: Rank, chip?: Chip, bank?: Bank): BusSegment[] {
  return [
    ...(rank ? [{ label: rank.rankCode + ':' + rank.name, href: rank.url }] : []),
    ...(chip ? [{ label: chip.chipCode + ':' + chip.name, href: chip.url }] : []),
    ...(bank ? [{ label: bank.bankCode, href: bank.url }] : []),
  ];
}
