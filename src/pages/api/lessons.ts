import type { APIRoute } from 'astro';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { createLesson, deleteLesson, listLessons, updateLesson } from '../../lib/content.js';
import { createErrorPayload, ensureString, readJsonBody, validateLessonPayload } from '../../lib/validation.js';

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
    return jsonResponse({ success: true, lessons: [] });
  }
  const lessons = await listLessons(db);
  return jsonResponse({ success: true, lessons });
};

export const POST: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  try {
    const body = validateLessonPayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const lesson = await createLesson(db, body);
    return jsonResponse({ success: true, lesson });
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
    const body = validateLessonPayload(rawBody);
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const lesson = await updateLesson(db, id, body);
    if (!lesson) {
      return jsonResponse(createErrorPayload('Lesson not found.'), 404);
    }
    return jsonResponse({ success: true, lesson });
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
    const deleted = await deleteLesson(db, id);
    if (!deleted) {
      return jsonResponse(createErrorPayload('Lesson not found.'), 404);
    }
    return jsonResponse({ success: true, deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
