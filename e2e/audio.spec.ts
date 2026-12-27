import { expect, test, type Page } from '@playwright/test';

// Replace the speech engine: record what would be spoken, with or without a Thai voice.
async function fakeVoices(page: Page, lang: string): Promise<void> {
  await page.addInitScript((voiceLang) => {
    const spoken: string[] = [];
    Object.assign(window, { spoken });
    window.SpeechSynthesisUtterance = class { constructor(public text: string) {} } as never;
    Object.defineProperty(window, 'speechSynthesis', {
      value: { getVoices: () => [{ lang: voiceLang }], cancel: () => {}, speak: (u: { text: string }) => spoken.push(u.text) }
    });
  }, lang);
}
const spoken = (page: Page): Promise<string[]> => page.evaluate(() => (window as unknown as { spoken: string[] }).spoken);

test('lesson, flashcard and quiz words can be heard', async ({ page }) => {
  await fakeVoices(page, 'th-TH');
  // Arrive by a client-side page change, which is how buttons are easily lost.
  await page.goto('/en/lessons', { waitUntil: 'networkidle' });
  await page.locator('a[href="/en/lessons/telling-time"]').click();
  await page.getByRole('button', { name: 'Listen: เที่ยงคืน' }).click();

  await page.goto('/en/flashcards/telling-time', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Listen: เที่ยงคืน' }).click();

  await page.goto('/en/quizzes/telling-time', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Listen: เที่ยงคืน' }).click();

  // Each page load starts a fresh record, so only the quiz click is left.
  expect(await spoken(page)).toEqual(['เที่ยงคืน']);
});

test('lesson buttons speak their own word', async ({ page }) => {
  await fakeVoices(page, 'th-TH');
  await page.goto('/en/lessons/beautiful', { waitUntil: 'networkidle' });
  for (const word of ['สวย', 'น่ารัก']) await page.getByRole('button', { name: `Listen: ${word}`, exact: true }).click();
  expect(await spoken(page)).toEqual(['สวย', 'น่ารัก']);
});

test('says so when the device has no Thai voice', async ({ page }) => {
  await fakeVoices(page, 'en-US');
  await page.goto('/en/lessons/beautiful', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Listen: สวย', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('No Thai voice');
  expect(await spoken(page)).toEqual([]);
});
