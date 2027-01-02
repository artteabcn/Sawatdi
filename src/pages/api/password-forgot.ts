import type { APIRoute } from 'astro';
import { defaultLocale, isLocale, useTranslations } from '../../i18n/ui.js';
import { getDbFromContext } from '../../lib/auth.js';
import { mailConfig, sendMail } from '../../lib/mail.js';
import { createReset } from '../../lib/password-reset.js';
import { ForgotSchema } from '../../lib/validations/auth.js';

export const prerender = false;

const reply = (body: unknown, status = 200): Response => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async (context): Promise<Response> => {
  const body = (await context.request.json().catch(() => null)) as { email?: unknown; locale?: unknown } | null;
  const parsed = ForgotSchema.safeParse(body);
  if (!parsed.success) return reply({ error: 'invalid' }, 400);
  const mail = mailConfig(context.locals.runtime?.env);
  const db = await getDbFromContext(context);
  if (!mail || !db) return reply({ error: 'unavailable' }, 503);

  const locale = typeof body?.locale === 'string' && isLocale(body.locale) ? body.locale : defaultLocale;
  const t = useTranslations(locale);
  const send = async (): Promise<void> => {
    const reset = await createReset(db, parsed.data.email);
    if (!reset) return;
    // After the #, so the token never reaches server logs.
    const link = new URL(`/${locale}/reset#${reset.token}`, context.request.url).toString();
    await sendMail(mail, { to: reset.email, subject: t('reset.mail.subject'), text: t('reset.mail.body').replace('{link}', () => link) });
  };
  // The answer is the same and equally quick whether or not the account exists.
  const ctx = context.locals.runtime?.ctx as { waitUntil?: (task: Promise<unknown>) => void } | undefined;
  if (ctx?.waitUntil) ctx.waitUntil(send());
  else await send();
  return reply({ success: true });
};
