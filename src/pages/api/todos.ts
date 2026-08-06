import type { APIRoute } from 'astro';
import { createTodoForUser, deleteTodoForUser, listTodosForUser, updateTodoForUser } from '../../lib/backend.js';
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
  return jsonResponse({ success: true, todos: listTodosForUser(userId) });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await parseBodyOrThrow(request, (value) => {
      const payload = value as Record<string, unknown>;
      return {
        userId: ensureString(payload.userId, 'userId'),
        text: ensureString(payload.text, 'text')
      };
    });

    const todo = createTodoForUser(body.userId, body.text);
    return jsonResponse({ success: true, todo });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  try {
    const body = await parseBodyOrThrow(request, (value) => {
      const payload = value as Record<string, unknown>;
      return {
        userId: ensureString(payload.userId, 'userId'),
        todoId: ensureString(payload.todoId, 'todoId'),
        text: (payload.text as string | undefined) ?? undefined,
        completed: payload.completed as boolean | undefined
      };
    });

    const changes: { text?: string; completed?: boolean } = {};
    if (body.text !== undefined) {
      changes.text = ensureString(body.text, 'text');
    }
    if (body.completed !== undefined) {
      changes.completed = body.completed;
    }

    const todo = updateTodoForUser(body.todoId, body.userId, changes);
    if (!todo) {
      return jsonResponse(createErrorPayload('Todo not found.'), 404);
    }
    return jsonResponse({ success: true, todo });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  try {
    const body = await parseBodyOrThrow(request, (value) => {
      const payload = value as Record<string, unknown>;
      return {
        userId: ensureString(payload.userId, 'userId'),
        todoId: ensureString(payload.todoId, 'todoId')
      };
    });

    const deleted = deleteTodoForUser(body.todoId, body.userId);
    if (!deleted) {
      return jsonResponse(createErrorPayload('Todo not found.'), 404);
    }
    return jsonResponse({ success: true, deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error.';
    return jsonResponse(createErrorPayload(message), 400);
  }
};
