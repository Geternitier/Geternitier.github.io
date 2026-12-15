export interface SearchEntry {
  title: string;
  description: string;
  url: string;
  words: number;
  category: string;
  topic: string;
  tags: string[];
  sections: { slug: string; text: string }[];
  body: string;
  address: string;
  rankCode: string;
  chipCode: string;
  bankCode: string;
}
