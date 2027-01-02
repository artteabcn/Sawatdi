import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// 3 January 2027 is a Sunday; midday in Bangkok.
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

for (const [day, name] of DAYS.entries()) {
  test(`${name}'s colour stays readable, light and dark`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(Date.UTC(2027, 0, 3 + day, 5)));
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      for (const path of ['/en', '/en/situations', '/en/lessons/restaurant', '/en/profile']) {
        await page.goto(path, { waitUntil: 'networkidle' });
        await expect(page.locator('html')).toHaveAttribute('data-day', String(day));
        const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
        expect(violations.flatMap((v) => v.nodes.map((n) => n.target.join(' '))), `${scheme} ${path}`).toEqual([]);
      }
    }
  });
}
