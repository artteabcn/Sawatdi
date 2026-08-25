import type { APIRoute } from 'astro';
import { count, eq } from 'drizzle-orm';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { todosTable, usersTable } from '../../db/schema.js';
import { createErrorPayload } from '../../lib/validation.js';

export const prerender = false;

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' }
  });
}

export const GET: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  if (!user || user.role !== 'admin') {
    return jsonResponse(createErrorPayload('Admin access required.'), 403);
  }

  const db = await getDbFromContext(context);
  if (!db) {
    return jsonResponse({ success: true, summary: { userCount: 0, todoCount: 0, adminCount: 0 }, user, users: [] });
  }

  const [userCountRow] = await db.select({ value: count() }).from(usersTable).all();
  const [todoCountRow] = await db.select({ value: count() }).from(todosTable).all();
  const [adminCountRow] = await db.select({ value: count() }).from(usersTable).where(eq(usersTable.role, 'admin')).all();

  const users = await db
    .select({
      id: usersTable.id,
      email: usersTable.email,
      displayName: usersTable.displayName,
      role: usersTable.role,
      locale: usersTable.locale,
      createdAt: usersTable.createdAt
    })
    .from(usersTable)
    .all();

  return jsonResponse({
    success: true,
    summary: {
      userCount: userCountRow?.value ?? 0,
      todoCount: todoCountRow?.value ?? 0,
      adminCount: adminCountRow?.value ?? 0
    },
    user,
    users
  });
};
