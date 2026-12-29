import type { APIRoute } from 'astro';
import { upsertGoogleUser } from '../../../lib/accounts.js';
import { createSession, getDbFromContext, getSessionCookieHeader } from '../../../lib/auth.js';
import { callbackUrl, exchangeCode, googleConfig } from '../../../lib/google.js';
import { normalizeLocale } from '../../../i18n/ui.js';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  const [state, saved] = (context.cookies.get('sawatdi_oauth')?.value ?? '').split('.');
  const locale = normalizeLocale(saved);
  const fail = context.redirect(`/${locale}/profile?auth=google-failed`);
  const config = googleConfig(context.locals.runtime?.env);
  const code = context.url.searchParams.get('code');
  const db = await getDbFromContext(context);
  if (!config || !db || !code || !state || context.url.searchParams.get('state') !== state) return fail;

  try {
    const profile = await exchangeCode(config, code, callbackUrl(context.request.url));
    const user = await upsertGoogleUser(db, profile, locale, config.adminEmail);
    const session = await createSession(context, user);
    const headers = new Headers({ location: `/${locale}/profile` });
    headers.append('set-cookie', getSessionCookieHeader(session.token, context.request));
    headers.append('set-cookie', 'sawatdi_oauth=; Path=/api/auth; Max-Age=0');
    return new Response(null, { status: 302, headers });
  } catch (error) {
    console.error('Google sign-in failed', error);
    return fail;
  }
};
