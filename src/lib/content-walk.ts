import type { FlashcardDeck, Lesson, Quiz } from './content.js';

/** Looks up one English phrase. Only called for text that has Latin words in it. */
export type Translate = (english: string) => string;

export interface Templates {
  whatMeans: string;
  howSay: string;
}

const LATIN = /[A-Za-z]{2}/;
const PREFIX = /^(\s*(?:#{1,6}|[-*]|\d+\.|>)\s+)?(.*?)\s*$/;

export function phrase(tr: Translate, value: string): string {
  return LATIN.test(value) ? tr(value.trim()) : value;
}

/** Translate a lesson's Markdown line by line, leaving Thai and romanisation columns alone. */
export function walkBody(tr: Translate, body: string): string {
  const lines = body.split('\n');
  return lines
    .map((line, i) => {
      const text = line.trim();
      if (text.startsWith('|')) {
        const cells = text.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
        if (cells.every((cell) => /^:?-+:?$/.test(cell))) return line;
        const header = /^\|[\s:|-]+$/.test(lines[i + 1]?.trim() ?? '');
        const out = cells.map((cell, j) => (header || j === 0 || j === cells.length - 1 || cells.length > 3 ? phrase(tr, cell) : cell));
        return `| ${out.join(' | ')} |`;
      }
      const [, prefix = '', rest = ''] = PREFIX.exec(line) ?? [];
      return prefix + phrase(tr, rest);
    })
    .join('\n');
}

function sentence(tr: Translate, templates: Templates, value: string): string {
  const means = /^What does (.*[\u0E00-\u0E7F].*) mean\?$/.exec(value);
  if (means) return templates.whatMeans.replace('{x}', () => means[1]!);
  const how = /^How do you say "(.+)"\?$/.exec(value);
  if (how) return templates.howSay.replace('{x}', () => phrase(tr, how[1]!));
  // "คำ (kham): meaning"
  const explained = /^([\u0E00-\u0E7F][^()]*?\([^)]*\):\s*)(.+)$/.exec(value);
  if (explained) return explained[1] + phrase(tr, explained[2]!);
  return phrase(tr, value);
}

export function walkLesson(tr: Translate, lesson: Lesson): Lesson {
  return {
    ...lesson,
    title: phrase(tr, lesson.title),
    unit: phrase(tr, lesson.unit),
    description: phrase(tr, lesson.description),
    objectives: lesson.objectives.map((o) => phrase(tr, o)),
    tags: lesson.tags.map((tag) => phrase(tr, tag)),
    body: walkBody(tr, lesson.body)
  };
}

export function walkDeck(tr: Translate, templates: Templates, deck: FlashcardDeck): FlashcardDeck {
  return {
    ...deck,
    cards: deck.cards.map((card) => ({
      ...card,
      back: phrase(tr, card.back),
      examples: card.examples?.map((example) => sentence(tr, templates, example))
    }))
  };
}

export function walkQuiz(tr: Translate, templates: Templates, quiz: Quiz): Quiz {
  return {
    ...quiz,
    title: phrase(tr, quiz.title),
    questions: quiz.questions.map((q) => ({
      ...q,
      prompt: sentence(tr, templates, q.prompt),
      // True/false answers are compared as "true" and "false", so they stay.
      options: q.options?.map((option) => phrase(tr, option)),
      answer: q.kind === 'true-false' ? q.answer : phrase(tr, q.answer),
      explanation: q.explanation === undefined ? undefined : sentence(tr, templates, q.explanation)
    }))
  };
}
