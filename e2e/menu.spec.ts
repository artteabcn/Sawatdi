import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'fr', 'de']) {
  test(`header menu opens and reaches lessons (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}`, { waitUntil: 'networkidle' });
    const menu = page.locator('#side-menu');
    const open = page.locator('header button[popovertarget="side-menu"]');
    await expect(menu).toBeHidden();
    await open.click();
    await expect(menu).toBeVisible();
    await menu.locator(`a[href="/${locale}/lessons"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/lessons/?$`));
    // Still works after a client-side page change.
    await expect(menu).toBeHidden();
    await open.click();
    await expect(menu.locator('[aria-current="page"]')).toHaveAttribute('href', `/${locale}/lessons`);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  });
}

test('open menu has no accessibility violations', async ({ page }) => {
  await page.goto('/en/lessons', { waitUntil: 'networkidle' });
  await page.locator('header button[popovertarget="side-menu"]').click();
  await expect(page.locator('#side-menu a').first()).toBeInViewport();
  const { violations } = await new AxeBuilder({ page }).include('#side-menu').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});
