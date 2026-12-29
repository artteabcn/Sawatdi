import { createServer, type Server } from 'node:http';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const password = 'correct horse battery';

async function signUp(page: Page, email: string): Promise<void> {
  await page.goto('/en/profile', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Create an account/ }).click();
  await page.getByLabel('Name').fill('Test Learner');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Create account', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();
}

async function signIn(page: Page, email: string, secret = password): Promise<void> {
  await page.goto('/en/profile', { waitUntil: 'networkidle' });
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(secret);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
}

async function rateACard(page: Page): Promise<void> {
  await page.goto('/en/flashcards/beautiful', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /reveal/i }).click();
  const saved = page.waitForResponse('**/api/progress');
  await page.getByRole('button', { name: 'again' }).click();
  await saved;
}

const cards = (page: Page): Promise<number> =>
  page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('sawatdi:progress') ?? '{"cards":{}}').cards).length);

test('progress follows the account to another device and leaves on sign out', async ({ page, browser }, info) => {
  const email = `learner-${info.project.name}@example.com`;
  await rateACard(page); // as a guest, before having an account
  await signUp(page, email);
  await rateACard(page);

  const other = await browser.newPage({ baseURL: info.project.use.baseURL });
  await signIn(other, email);
  await expect(other.getByRole('button', { name: 'Sign out' })).toBeVisible();
  expect(await cards(other)).toBe(1);
  await other.getByRole('button', { name: 'Sign out' }).click();
  await expect(other.getByText('Signed out.')).toBeVisible();
  expect(await cards(other)).toBe(0);

  // Someone else on that device starts with nothing.
  await signUp(other, `second-${info.project.name}@example.com`);
  expect(await cards(other)).toBe(0);
  await other.close();
});

test('bad input, wrong passwords and demo accounts are refused', async ({ page, request }, info) => {
  await page.goto('/en/profile', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Create an account/ }).click();
  await page.getByLabel('Password').fill('short');
  await page.getByRole('button', { name: 'Create account', exact: true }).click();
  await expect(page.getByText('Use at least 8 characters.')).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);

  for (const [email, secret] of [['admin@example.com', 'admin-pass'], ['learner@example.com', 'demo-pass']]) {
    expect((await request.post('/api/auth', { data: { email, password: secret } })).status()).toBe(401);
  }
  expect(await (await request.post('/api/progress', { data: {} })).json()).toEqual({ userId: null });

  const email = `locked-${info.project.name}@example.com`;
  for (let i = 0; i < 10; i++) await request.post('/api/auth', { data: { email, password: 'nope' } });
  await signIn(page, email);
  await expect(page.getByRole('status').filter({ hasText: 'Too many' })).toBeVisible();
});

test.describe('Google sign-in', () => {
  test.skip(({ isMobile }) => isMobile, 'uses one local stand-in for Google');
  let google: Server;
  let person = { sub: '', email: '' };

  test.beforeAll(async () => {
    google = createServer((_req, res) => {
      const claims = { iss: 'https://accounts.google.com', aud: 'test-client', exp: Date.now() / 1000 + 60, email_verified: true, name: 'Google Person', ...person };
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ id_token: `x.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.x` }));
    });
    await new Promise<void>((done) => google.listen(8800, '127.0.0.1', done));
  });
  test.afterAll(() => google.close());

  // Follow our redirect by hand: capture the state, then answer as Google would.
  async function signInWithGoogle(page: Page, state?: string): Promise<string> {
    const start = await page.request.get('/api/auth/google?locale=en', { maxRedirects: 0 });
    const target = new URL(start.headers()['location']!);
    expect(target.host).toBe('accounts.google.com');
    await page.goto(`/api/auth/google-callback?code=abc&state=${state ?? target.searchParams.get('state')}`);
    return page.url();
  }

  test('creates the account, makes only the owner admin, and rejects a forged answer', async ({ page }) => {
    person = { sub: 'g-1', email: 'visitor@example.com' };
    expect(await signInWithGoogle(page, 'forged')).toContain('auth=google-failed');
    await signInWithGoogle(page);
    await expect(page.getByText('visitor@example.com')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Admin dashboard' })).toHaveCount(0);

    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByText('Signed out.')).toBeVisible();
    person = { sub: 'g-2', email: 'owner@example.com' };
    await signInWithGoogle(page);
    await expect(page.getByRole('link', { name: 'Admin dashboard' })).toBeVisible();
  });

  test('takes over an unproven password account with the same address', async ({ page, request }) => {
    const email = 'squatted@example.com';
    await request.post('/api/signup', { data: { email, password, displayName: 'Squatter' } });
    person = { sub: 'g-3', email };
    await signInWithGoogle(page);
    expect((await (await request.get('/api/auth')).json()).user).toBeNull();
    expect((await request.post('/api/auth', { data: { email, password } })).status()).toBe(401);
  });
});
