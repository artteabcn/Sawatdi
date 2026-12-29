import { fold } from './search.js';
import type { Vocab } from './thai.js';

let cache: Promise<Vocab[]> | undefined;

/** The general dictionary, fetched once and only when something needs it. */
export function loadDictionary(): Promise<Vocab[]> {
  cache ??= fetch('/dictionary.json')
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<[string, string, string][]>;
    })
    .then((rows) => rows.map(([thai, phonetic, meaning]) => ({ thai, phonetic, meaning })))
    .catch((error: unknown) => {
      cache = undefined;
      throw error;
    });
  return cache;
}

// Folding 20,000 entries on every keystroke is slow on a phone, so do it once.
const folded = new WeakMap<Vocab[], { entry: Vocab; thai: string; sound: string; senses: string[] }[]>();

function prepare(words: Vocab[]) {
  let rows = folded.get(words);
  if (!rows) {
    rows = words.map((entry) => ({
      entry,
      thai: entry.thai.replace(/\s/g, ''),
      sound: fold(entry.phonetic).replace(/[\s-]/g, ''),
      senses: fold(entry.meaning).split('; ').map((s) => s.replace(/^(to|a|an|the) /, ''))
    }));
    folded.set(words, rows);
  }
  return rows;
}

/** Best dictionary matches for Thai, romanised Thai or an English word. */
export function lookUp(words: Vocab[], input: string, limit: number): Vocab[] {
  const query = fold(input);
  const isThai = /[\u0E00-\u0E7F]/.test(query);
  if (!query || (!isThai && query.length < 2)) return [];
  const english = query.replace(/^(to|a|an|the) /, '');
  const compact = query.replace(/[\s-]/g, '');

  const matches: { entry: Vocab; score: number }[] = [];
  for (const row of prepare(words)) {
    let score = 9;
    if (isThai) {
      if (row.thai === compact) score = 0;
      else if (row.thai.startsWith(compact)) score = 2;
      else if (row.thai.includes(compact)) score = 4;
    } else {
      // An exact first meaning is a better answer than an exact later one.
      const at = row.senses.indexOf(english);
      if (at === 0) score = 0;
      else if (at > 0 || row.sound === compact) score = 1;
      else if (row.senses.some((s) => s.startsWith(`${english} `))) score = 3;
      else if (compact.length > 2 && row.sound.startsWith(compact)) score = 4;
    }
    if (score < 9) matches.push({ entry: row.entry, score });
  }
  return matches
    .sort((a, b) => a.score - b.score || a.entry.thai.length - b.entry.thai.length)
    .slice(0, limit)
    .map((m) => m.entry);
}
