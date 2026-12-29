import type { APIRoute } from 'astro';
import { createSession, getSessionCookieHeader, registerUser } from '../../lib/auth.js';
import { createErrorPayload } from '../../lib/validation.js';
import { SignupSchema } from '../../lib/validations/auth.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const POST: APIRoute = async (context) => {
  const parsed = SignupSchema.safeParse(await context.request.json().catch(() => null));
  if (!parsed.success) return jsonResponse(createErrorPayload('invalid'), 400);
  try {
    const locale = context.cookies.get('sawatdi:lang')?.value ?? 'en';
    const result = await registerUser(context, { ...parsed.data, locale });

    if (!result.ok) {
      return jsonResponse(createErrorPayload(result.reason === 'email-taken' ? 'taken' : 'unavailable'), result.reason === 'email-taken' ? 409 : 503);
    }

    const session = await createSession(context, result.user);
    const headers = new Headers();
    headers.set('content-type', 'application/json');
    headers.append('set-cookie', getSessionCookieHeader(session.token, context.request));
    return new Response(JSON.stringify({ success: true, user: session.user }), { status: 200, headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
