import { site } from '@/site.config';

export const directoryUrl = '/categories/';

export interface DirectoryBank {
  url: string;
  bankCode: string;
  title: string;
  words: number;
  updated: number;
  terms: string;
}

export interface DirectoryChip {
  url: string;
  chipCode: string;
  name: string;
  english?: string;
  seoDescription?: string;
  banks: DirectoryBank[];
}

export interface DirectoryRank {
  url: string;
  rankCode: string;
  name: string;
  seoDescription: string;
  chips: DirectoryChip[];
}

export function directoryPage(ranks: DirectoryRank[], pathname: string) {
  const path = pathname.replace(/\/?$/, '/').replace(/%[\da-f]{2}/gi, (escape) => escape.toUpperCase());
  const root = path === directoryUrl;
  const rank = root ? ranks[0] : ranks.find((entry) => path.startsWith(entry.url));
  const topic = rank?.chips.find((entry) => entry.url === path);
  if (!root && path !== rank?.url && !topic) return;

  const chip = topic ?? rank?.chips[0];
  const bus = [];
  if (root) bus.push({ label: 'DIMM', href: directoryUrl });
  else if (rank) bus.push({ label: `${rank.rankCode}:${rank.name}`, href: rank.url });
  if (topic) bus.push({ label: `${topic.chipCode}:${topic.name}`, href: topic.url });

  return {
    rank, chip, bus,
    rankCurrent: rank?.url === path,
    chipCurrent: Boolean(topic),
    title: root ? '分类' : [rank?.name, topic?.name].filter(Boolean).join(' · '),
    seoDescription: topic?.seoDescription ?? (root ? undefined : rank?.seoDescription) ?? site.description,
  };
}

export function bankCapacity(count: number) {
  return `${count} ${count === 1 ? 'BANK' : 'BANKS'}`;
}

export function dieColumns(count: number) {
  return Math.max(3, Math.ceil(Math.sqrt(count)));
}

const wordCount = new Intl.NumberFormat('en-US');

export function formatWordCount(words: number) {
  return `${wordCount.format(words)} 字`;
}
