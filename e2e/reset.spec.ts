import { createServer, type Server } from 'node:http';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

interface Sent {
  to: string[];
  subject: string;
  text: string;
}

// Stands in for Resend.
const inbox: Sent[] = [];
let server: Server;

test.describe.configure({ mode: 'serial' });

test.beforeAll(async ({}, info) => {
  // One fake mail server per port: the two projects may run side by side.
  test.skip(info.project.name !== 'desktop', 'one mail server is enough');
  server = createServer((request, response) => {
    let body = '';
    request.on('data', (chunk) => (body += chunk));
    request.on('end', () => {
      inbox.push(JSON.parse(body) as Sent);
      response.end('{}');
    });
  });
  await new Promise<void>((resolve) => server.listen(8801, '127.0.0.1', resolve));
});

test.afterAll(() => {
  server?.close();
});

test('a forgotten password can be replaced once, from the emailed link', async ({ page, request }) => {
  const email = 'forgetful@example.com';
  await request.post('/api/signup', { data: { email, password: 'first password', displayName: 'Forgetful' } });

  // An unknown address gets the same answer and no email.
  expect((await request.post('/api/password-forgot', { data: { email: 'nobody@example.com' } })).status()).toBe(200);

  await page.context().clearCookies();
  await page.goto('/fr/profile', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Mot de passe oublié ?' }).click();
  await page.getByLabel('E-mail de votre compte').fill(email);
  await page.getByRole('button', { name: 'Recevoir un lien' }).click();
  await expect(page.getByText('un lien est en route')).toBeVisible();
  await expect.poll(() => inbox.length).toBe(1);
  expect(inbox[0]!.to).toEqual([email]);
  const link = /http\S+\/fr\/reset#[a-f0-9]+/.exec(inbox[0]!.text)![0];

  await page.goto(link, { waitUntil: 'networkidle' });
  const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.getByLabel('Nouveau mot de passe').fill('second password');
  await page.getByRole('button', { name: 'Enregistrer le mot de passe' }).click();
  await expect(page.getByText('Votre mot de passe est modifié')).toBeVisible();

  const signIn = (password: string) => request.post('/api/auth', { data: { email, password } });
  expect((await signIn('first password')).status()).toBe(401);
  expect((await signIn('second password')).status()).toBe(200);

  const again = await request.post('/api/password-reset', { data: { token: link.split('#')[1], password: 'third password' } });
  expect(again.status()).toBe(410);
});

test('only three links an hour are sent to one address', async ({ request }) => {
  const email = 'impatient@example.com';
  await request.post('/api/signup', { data: { email, password: 'first password', displayName: 'Impatient' } });
  const before = inbox.length;
  for (let i = 0; i < 5; i++) await request.post('/api/password-forgot', { data: { email } });
  await expect.poll(() => inbox.length - before).toBe(3);
});
