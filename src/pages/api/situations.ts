import type { APIRoute } from 'astro';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { createSituation, deleteSituation, listSituations, updateSituation } from '../../lib/content.js';
import { createErrorPayload, ensureString, readJsonBody, validateSituationPayload } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

async function requireAdmin(context: Parameters<APIRoute>[0]) {
  const user = await getSessionFromRequest(context);
  if (!user || user.role !== 'admin') {
    return null;
  }
  return user;
}

export const GET: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  const db = await getDbFromContext(context);
  if (!db) {
    return jsonResponse({ success: true, situations: [] });
  }
  const situations = await listSituations(db);
  return jsonResponse({ success: true, situations });
};

export const POST: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  try {
    const body = validateSituationPayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const situation = await createSituation(db, body);
    return jsonResponse({ success: true, situation });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const PATCH: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  try {
    const rawBody = await readJsonBody<{ id?: unknown }>(context.request);
    const id = ensureString(rawBody.id, 'id');
    const body = validateSituationPayload(rawBody);
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const situation = await updateSituation(db, id, body);
    if (!situation) {
      return jsonResponse(createErrorPayload('Situation not found.'), 404);
    }
    return jsonResponse({ success: true, situation });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const DELETE: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  try {
    const body = await readJsonBody<{ id?: unknown }>(context.request);
    const id = ensureString(body.id, 'id');
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const deleted = await deleteSituation(db, id);
    if (!deleted) {
      return jsonResponse(createErrorPayload('Situation not found.'), 404);
    }
    return jsonResponse({ success: true, deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
