import type { APIRoute } from 'astro';
import { and, desc, eq } from 'drizzle-orm';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { todosTable } from '../../db/schema.js';
import { createErrorPayload, validateTodoCreatePayload, validateTodoUpdatePayload, ensureString, readJsonBody } from '../../lib/validation.js';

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

  const db = await getDbFromContext(context);
  if (!db) {
    return jsonResponse({ success: true, todos: [] });
  }

  const todos = await db
    .select()
    .from(todosTable)
    .where(eq(todosTable.userId, user.id))
    .orderBy(desc(todosTable.createdAt))
    .all();

  return jsonResponse({ success: true, todos });
};

export const POST: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user) {
    return jsonResponse(createErrorPayload('Sign in required.'), 401);
  }

  try {
    const body = validateTodoCreatePayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }

    const now = new Date().toISOString();
    const todo = {
      id: `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      userId: user.id,
      text: body.text,
      completed: false,
      createdAt: now,
      updatedAt: now
    };

    await db.insert(todosTable).values(todo).execute();
    return jsonResponse({ success: true, todo });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const PATCH: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user) {
    return jsonResponse(createErrorPayload('Sign in required.'), 401);
  }

  try {
    const body = validateTodoUpdatePayload(await readJsonBody(context.request));
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }

    const changes: { text?: string; completed?: boolean; updatedAt: string } = {
      updatedAt: new Date().toISOString()
    };
    if (body.text !== undefined) changes.text = body.text;
    if (body.completed !== undefined) changes.completed = body.completed;

    const updated = await db
      .update(todosTable)
      .set(changes)
      .where(and(eq(todosTable.id, body.id), eq(todosTable.userId, user.id)))
      .returning()
      .get();

    if (!updated) {
      return jsonResponse(createErrorPayload('Todo not found.'), 404);
    }
    return jsonResponse({ success: true, todo: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const DELETE: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user) {
    return jsonResponse(createErrorPayload('Sign in required.'), 401);
  }

  try {
    const body = await readJsonBody<{ id?: unknown }>(context.request);
    const id = ensureString(body.id, 'id');
    const db = await getDbFromContext(context);
    if (!db) {
      return jsonResponse(createErrorPayload('Storage is unavailable right now.'), 503);
    }

    const deleted = await db
      .delete(todosTable)
      .where(and(eq(todosTable.id, id), eq(todosTable.userId, user.id)))
      .returning()
      .get();

    if (!deleted) {
      return jsonResponse(createErrorPayload('Todo not found.'), 404);
    }
    return jsonResponse({ success: true, deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
