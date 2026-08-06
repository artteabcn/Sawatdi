import type { APIRoute } from 'astro';
import { clearSessionCookieHeader, createSession, getSessionCookieHeader, getSessionFromRequest, invalidateSession, loginUser } from '../../lib/auth.js';
import { createErrorPayload, ensureString, parseBodyOrThrow } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const GET: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  return jsonResponse({ success: true, user });
};

export const POST: APIRoute = async (context) => {
  try {
    const body = await parseBodyOrThrow(context.request, (value) => {
      const payload = value as Record<string, unknown>;
      return {
        email: ensureString(payload.email, 'email'),
        password: ensureString(payload.password, 'password'),
        locale: (payload.locale as string | undefined) ?? 'en'
      };
    });

    const user = await loginUser(context, body.email, body.password);
    if (!user) {
      return jsonResponse(createErrorPayload('Invalid email or password.'), 401);
    }

    const session = await createSession(context, { ...user, locale: body.locale || user.locale });
    const headers = new Headers();
    headers.set('content-type', 'application/json');
    headers.append('set-cookie', getSessionCookieHeader(session.token, context.request));
    return new Response(JSON.stringify({ success: true, user: session.user }), {
      status: 200,
      headers
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const DELETE: APIRoute = async (context) => {
  await invalidateSession(context);
  const headers = new Headers();
  headers.set('content-type', 'application/json');
  headers.append('set-cookie', clearSessionCookieHeader(context.request));
  return new Response(JSON.stringify({ success: true }), { status: 200, headers });
};
