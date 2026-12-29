export interface Vocab {
  thai: string;
  phonetic: string;
  meaning: string;
}

export interface Word {
  thai: string;
  entry?: Vocab;
}

/** The text reader puts stray spaces inside Thai words; Thai itself has none. */
export function tidyThai(text: string): string {
  return text
    .replace(/([\u0E00-\u0E7F])[ \t]+(?=[\u0E00-\u0E7F])/g, '$1')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

/** Split Thai text into words, preferring the longest word the lessons teach. */
export function splitWords(text: string, vocab: Vocab[]): Word[] {
  const known = new Map(vocab.map((v) => [v.thai.replace(/\s/g, ''), v]));
  // Longer entries are sayings, and trying every length would be slow.
  let longest = 0;
  for (const key of known.keys()) longest = Math.max(longest, Math.min(key.length, 30));
  const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
  const words: Word[] = [];

  for (const run of text.match(/[\u0E01-\u0E4E]+/g) ?? []) {
    let pending = '';
    const flush = (): void => {
      for (const part of segmenter.segment(pending)) words.push({ thai: part.segment });
      pending = '';
    };
    for (let i = 0; i < run.length; ) {
      let size = Math.min(longest, run.length - i);
      while (size > 1 && !known.has(run.slice(i, i + size))) size--;
      const piece = run.slice(i, i + size);
      const entry = size > 1 ? known.get(piece) : undefined;
      if (entry) {
        flush();
        words.push({ thai: piece, entry });
        i += size;
      } else {
        pending += run[i];
        i += 1;
      }
    }
    flush();
  }
  return words;
}
