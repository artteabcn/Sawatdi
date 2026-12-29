import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the menu leads to About, with contacts', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'networkidle' });
  await page.locator('header button[popovertarget="side-menu"]').click();
  await page.locator('#side-menu').getByRole('link', { name: 'About the app' }).click();
  await expect(page.getByText('free to use')).toBeVisible();
  for (const href of ['https://arkadya.tech', 'https://wa.me/66886875964', 'https://line.me/R/ti/p/@214pkngv', 'mailto:hello@arkadya.tech']) {
    await expect(page.locator(`main a[href="${href}"]`)).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
});

test('flashcards and quizzes show how to say the Thai', async ({ page }) => {
  await page.goto('/en/flashcards/beautiful', { waitUntil: 'networkidle' });
  await expect(page.locator('main').getByText('sǔay', { exact: true })).toBeVisible();
  await page.goto('/en/quizzes/beautiful', { waitUntil: 'networkidle' });
  await expect(page.locator('main h2 + p')).toHaveText(/[a-zǎâàáǔûùúǐîìíěêèéǒôòó]/);
});
