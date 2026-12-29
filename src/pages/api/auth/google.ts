import type { APIRoute } from 'astro';
import { callbackUrl, googleConfig } from '../../../lib/google.js';
import { normalizeLocale } from '../../../i18n/ui.js';

export const prerender = false;

export const GET: APIRoute = (context) => {
  const config = googleConfig(context.locals.runtime?.env);
  const locale = normalizeLocale(context.url.searchParams.get('locale') ?? undefined);
  if (!config) return context.redirect(`/${locale}/profile?auth=google-failed`);

  // The state value ties Google's answer to this browser.
  const state = crypto.randomUUID();
  const secure = context.url.protocol === 'https:' ? '; Secure' : '';
  const target = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  target.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: callbackUrl(context.request.url),
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account'
  }).toString();
  return new Response(null, {
    status: 302,
    headers: {
      location: target.toString(),
      'set-cookie': `sawatdi_oauth=${state}.${locale}; Path=/api/auth; HttpOnly; SameSite=Lax; Max-Age=600${secure}`
    }
  });
};
