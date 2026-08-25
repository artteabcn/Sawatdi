import type { APIRoute } from 'astro';
import { createSession, getSessionCookieHeader, registerUser } from '../../lib/auth.js';
import { createErrorPayload, parseBodyOrThrow, validateSignupPayload } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const POST: APIRoute = async (context) => {
  try {
    const body = await parseBodyOrThrow(context.request, validateSignupPayload);
    const result = await registerUser(context, body);

    if (!result.ok) {
      const message = result.reason === 'email-taken' ? 'An account with that email already exists.' : 'Storage is unavailable right now.';
      return jsonResponse(createErrorPayload(message), result.reason === 'email-taken' ? 409 : 503);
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
