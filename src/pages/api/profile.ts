import type { APIRoute } from 'astro';
import { findUserById } from '../../lib/backend.js';
import { createErrorPayload, ensureString, parseBodyOrThrow } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const GET: APIRoute = async ({ url }) => {
  const userId = url.searchParams.get('userId') ?? 'demo-user';
  const user = findUserById(userId);
  if (!user) {
    return jsonResponse(createErrorPayload('User profile not found.'), 404);
  }
  return jsonResponse({ success: true, profile: user });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await parseBodyOrThrow(request, (value) => {
      const payload = value as Record<string, unknown>;
      return {
        userId: ensureString(payload.userId, 'userId'),
        displayName: ensureString(payload.displayName, 'displayName'),
        locale: ensureString(payload.locale, 'locale')
      };
    });

    const user = findUserById(body.userId);
    if (!user) {
      return jsonResponse(createErrorPayload('User profile not found.'), 404);
    }

    user.displayName = body.displayName;
    user.locale = body.locale;
    user.updatedAt = new Date().toISOString();

    return jsonResponse({ success: true, profile: user });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
