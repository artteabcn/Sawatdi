import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const [kind, query, thai] of [['English', 'elephant', 'ช้าง'], ['Thai', 'ช้าง', 'ช้าง'], ['romanisation', 'cháang', 'ช้าง']] as const) {
  test(`looks up a word the lessons do not teach, by ${kind}`, async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await page.getByRole('searchbox').fill(query);
    const words = page.getByRole('region', { name: 'Dictionary' });
    await expect(words.locator('li').filter({ has: page.getByText(thai, { exact: true }) })).toContainText('elephant');
    await expect(page.getByRole('link', { name: 'Translate with Google' })).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).include('[role="search"]').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}
