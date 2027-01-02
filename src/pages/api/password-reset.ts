import type { APIRoute } from 'astro';
import { getDbFromContext } from '../../lib/auth.js';
import { useReset } from '../../lib/password-reset.js';
import { ResetSchema } from '../../lib/validations/auth.js';

export const prerender = false;

const reply = (body: unknown, status = 200): Response => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async (context): Promise<Response> => {
  const parsed = ResetSchema.safeParse(await context.request.json().catch(() => null));
  if (!parsed.success) return reply({ error: 'invalid' }, 400);
  const db = await getDbFromContext(context);
  if (!db) return reply({ error: 'unavailable' }, 503);
  const done = await useReset(db, parsed.data.token, parsed.data.password);
  return done ? reply({ success: true }) : reply({ error: 'expired' }, 410);
};
