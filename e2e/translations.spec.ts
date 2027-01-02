import { expect, test } from '@playwright/test';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { walkDeck, walkLesson, walkQuiz, phrase, type Translate } from '../src/lib/content-walk';
import type { FlashcardDeck, Lesson, Quiz, Situation } from '../src/lib/content';

const templates = { whatMeans: '{x}', howSay: '{x}' };

for (const locale of ['fr', 'de']) {
  test(`every piece of content has a ${locale} translation`, () => {
    const table: Record<string, string> = JSON.parse(readFileSync(`src/i18n/content/${locale}.json`, 'utf8'));
    const missing = new Set<string>();
    const tr: Translate = (english) => {
      if (!(english in table)) missing.add(english);
      return table[english] ?? english;
    };
    // The content APIs are for admins, so read the test database directly.
    const get = <T>(table: string): T[] => {
      // The running server may hold the database for a moment.
      const query = (attempt: number): string => {
        try {
          return execSync(`npx wrangler d1 execute sawatdi-db --local --persist-to .wrangler/e2e-state --json --command "select * from ${table}"`, { maxBuffer: 20_000_000 }).toString();
        } catch (error) {
          if (attempt >= 5) throw error;
          execSync('node -e "setTimeout(() => {}, 500)"');
          return query(attempt + 1);
        }
      };
      const out = query(0);
      const rows = JSON.parse(out.slice(out.indexOf('[')))[0].results as Record<string, string>[];
      return rows.map((row) => ({
        ...row,
        ...Object.fromEntries(['objectives', 'tags', 'cards', 'questions'].filter((key) => key in row).map((key) => [key, JSON.parse(row[key]!)]))
      })) as T[];
    };
    const lessons = get<Lesson>('lessons');
    const decks = get<FlashcardDeck>('flashcard_decks');
    const quizzes = get<Quiz>('quizzes');
    const situations = get<Situation>('situations');
    expect([lessons, decks, quizzes, situations].every((list) => list.length > 0)).toBe(true);

    lessons.forEach((lesson) => walkLesson(tr, lesson));
    decks.forEach((deck) => walkDeck(tr, templates, deck));
    situations.forEach((s) => phrase(tr, s.title));
    const ambiguous = quizzes
      .flatMap((quiz) => walkQuiz(tr, templates, quiz).questions)
      .filter((q) => q.options && (new Set(q.options).size !== q.options.length || !q.options.includes(q.answer)));
    expect([...missing]).toEqual([]);
    expect(ambiguous).toEqual([]);
  });
}

test('the French quiz, lesson and flashcards are in French', async ({ page }) => {
  await page.goto('/fr/quizzes');
  await expect(page.locator('main')).toContainText('Au restaurant');
  await page.goto('/fr/quizzes/delivery');
  await expect(page.locator('main')).toContainText('Que veut dire');
  await page.goto('/fr/lessons/restaurant');
  await expect(page.locator('article')).toContainText('Puis-je avoir la carte ?');
  await expect(page.locator('article')).not.toContainText(/May I have|Beginner|objectives\b/);
  await page.goto('/fr/flashcards');
  await expect(page.locator('main')).toContainText('Au restaurant');
  await page.goto('/de/situations');
  await expect(page.locator('main')).toContainText('Krankenhaus');
});
