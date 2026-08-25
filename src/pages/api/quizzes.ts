import type { APIRoute } from 'astro';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { createQuiz, deleteQuiz, listQuizzes, updateQuiz } from '../../lib/content.js';
import { createErrorPayload, ensureString, readJsonBody, validateQuizPayload } from '../../lib/validation.js';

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
    return jsonResponse({ success: true, quizzes: [] });
  }
  const quizzes = await listQuizzes(db);
  return jsonResponse({ success: true, quizzes });
};

export const POST: APIRoute = async (context) => {
  if (!(await requireAdmin(context))) {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }
  try {
    const body = validateQuizPayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const quiz = await createQuiz(db, body);
    return jsonResponse({ success: true, quiz });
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
    const body = validateQuizPayload(rawBody);
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }
    const quiz = await updateQuiz(db, id, body);
    if (!quiz) {
      return jsonResponse(createErrorPayload('Quiz not found.'), 404);
    }
    return jsonResponse({ success: true, quiz });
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
    const deleted = await deleteQuiz(db, id);
    if (!deleted) {
      return jsonResponse(createErrorPayload('Quiz not found.'), 404);
    }
    return jsonResponse({ success: true, deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
