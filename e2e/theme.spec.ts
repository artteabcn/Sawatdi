import { expect, test } from '@playwright/test';

test('dark mode stays on while moving around', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'networkidle' });
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: /^Theme:/ });
  // system -> light -> dark
  await toggle.click();
  await toggle.click();
  await expect(html).toHaveClass(/\bdark\b/);

  for (const name of ['Situations', 'Practice', 'Profile', 'Home']) {
    await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name }).click();
    await expect(page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name })).toHaveAttribute('aria-current', 'page');
    await expect(html).toHaveClass(/\bdark\b/);
  }
  await page.goBack();
  await expect(html).toHaveClass(/\bdark\b/);
});
