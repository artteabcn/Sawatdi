import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'fr', 'de']) {
  test(`privacy and terms are complete and linked (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}/about`, { waitUntil: 'networkidle' });
    for (const kind of ['privacy', 'terms']) {
      await expect(page.locator(`main a[href="/${locale}/${kind}"]`)).toBeVisible();
      await expect(page.locator(`#side-menu a[href="/${locale}/${kind}"]`)).toHaveCount(1);
    }
    for (const kind of ['privacy', 'terms']) {
      await page.goto(`/${locale}/${kind}`);
      await expect(page.locator('main section')).toHaveCount(11);
      await expect(page.locator('main')).toContainText('0845567012791');
      await expect(page.locator('main')).not.toContainText('legal.');
      const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
      expect(violations.map((v) => v.id)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    }
  });
}
