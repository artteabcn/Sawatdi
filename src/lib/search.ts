export interface SearchLesson {
  slug: string;
  title: string;
  description: string;
}

export interface SearchPhrase {
  slug: string;
  thai: string;
  phonetic: string;
  meaning: string;
}

export interface SearchIndex {
  lessons: SearchLesson[];
  phrases: SearchPhrase[];
}

/** Ignore case and the tone accents of romanised Thai, which few people can type. Thai marks stay. */
export function fold(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// 0 is the whole field, 1 the start of a word, 2 anywhere.
function rank(field: string, query: string): number {
  const value = fold(field);
  if (value === query) return 0;
  if (` ${value.replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')}`.includes(` ${query}`)) return 1;
  // Thai has no spaces between words, and people often type romanised syllables without hyphens.
  return value.replace(/[\s-]/g, '').includes(query.replace(/[\s-]/g, '')) ? 2 : 3;
}

function best<T>(items: T[], fields: (item: T) => string[], query: string): T[] {
  return items
    .map((item) => ({ item, score: Math.min(...fields(item).map((field) => rank(field, query))) }))
    .filter((match) => match.score < 3)
    .sort((a, b) => a.score - b.score)
    .map((match) => match.item);
}

export function search(index: SearchIndex, input: string): SearchIndex {
  const query = fold(input);
  if (!query) return { lessons: [], phrases: [] };
  return {
    lessons: best(index.lessons, (l) => [l.title, l.description], query),
    phrases: best(index.phrases, (p) => [p.thai, p.phonetic, p.meaning], query)
  };
}
