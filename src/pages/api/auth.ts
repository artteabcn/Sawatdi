import type { APIRoute } from 'astro';
import { clearSessionCookieHeader, createSession, getSessionCookieHeader, getSessionFromRequest, invalidateSession, loginUser, getDbFromContext } from '../../lib/auth.js';
import { recordFailure, tooManyFailures } from '../../lib/accounts.js';
import { googleConfig } from '../../lib/google.js';
import { mailConfig } from '../../lib/mail.js';
import { LoginSchema } from '../../lib/validations/auth.js';
import { createErrorPayload } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const GET: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  return jsonResponse({ success: true, user, google: googleConfig(context.locals.runtime?.env) !== null, reset: mailConfig(context.locals.runtime?.env) !== null });
};

export const POST: APIRoute = async (context) => {
  const body = (await context.request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = LoginSchema.safeParse({ displayName: '', ...body });
  const db = await getDbFromContext(context);
  if (!parsed.success) return jsonResponse(createErrorPayload('invalid'), 400);
  if (!db) return jsonResponse(createErrorPayload('unavailable'), 503);

  const { email, password } = parsed.data;
  if (await tooManyFailures(db, email)) return jsonResponse(createErrorPayload('locked'), 429);
  const user = await loginUser(context, email, password);
  if (!user) {
    await recordFailure(db, email);
    return jsonResponse(createErrorPayload('wrong'), 401);
  }

  const session = await createSession(context, user);
  const headers = new Headers({ 'content-type': 'application/json' });
  headers.append('set-cookie', getSessionCookieHeader(session.token, context.request));
  return new Response(JSON.stringify({ success: true, user: session.user }), { status: 200, headers });
};

export const DELETE: APIRoute = async (context) => {
  await invalidateSession(context);
  const headers = new Headers();
  headers.set('content-type', 'application/json');
  headers.append('set-cookie', clearSessionCookieHeader(context.request));
  return new Response(JSON.stringify({ success: true }), { status: 200, headers });
};
