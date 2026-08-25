import type { APIRoute } from 'astro';
import { eq } from 'drizzle-orm';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { usersTable } from '../../db/schema.js';
import { createErrorPayload, validateProfileUpdatePayload, readJsonBody } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const GET: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user) {
    return jsonResponse(createErrorPayload('Sign in required.'), 401);
  }
  return jsonResponse({ success: true, profile: user });
};

export const POST: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user) {
    return jsonResponse(createErrorPayload('Sign in required.'), 401);
  }

  try {
    const body = validateProfileUpdatePayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }

    const changes: { displayName?: string; locale?: string; updatedAt: string } = {
      updatedAt: new Date().toISOString()
    };
    if (body.displayName !== undefined) changes.displayName = body.displayName;
    if (body.locale !== undefined) changes.locale = body.locale;

    const updated = await db
      .update(usersTable)
      .set(changes)
      .where(eq(usersTable.id, user.id))
      .returning({
        id: usersTable.id,
        email: usersTable.email,
        displayName: usersTable.displayName,
        role: usersTable.role,
        locale: usersTable.locale
      })
      .get();

    if (!updated) {
      return jsonResponse(createErrorPayload('Profile not found.'), 404);
    }
    return jsonResponse({ success: true, profile: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
