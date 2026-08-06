import type { APIRoute } from 'astro';
import { getSessionFromRequest } from '../../lib/auth.js';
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

  return jsonResponse({
    success: true,
    summary: {
      userCount: 2,
      todoCount: 0,
      adminCount: 1
    },
    user
  });
};
