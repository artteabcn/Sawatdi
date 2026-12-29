import type { APIRoute } from 'astro';
import { syncProgress } from '../../lib/accounts.js';
import { getDbFromContext, getSessionFromRequest } from '../../lib/auth.js';
import { SyncSchema } from '../../lib/validations/progress.js';

export const prerender = false;

const json = (payload: unknown, status = 200): Response =>
  new Response(JSON.stringify(payload), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async (context) => {
  const user = await getSessionFromRequest(context);
  const db = await getDbFromContext(context);
  // Not an error: every page asks, and most visitors are guests.
  if (!user || !db) return json({ userId: null });

  const text = await context.request.text();
  if (text.length > 200_000) return json({ error: 'too-large' }, 413);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'invalid' }, 400);
  }
  const parsed = SyncSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'invalid' }, 400);

  // Never copy one person's progress into another's account on a shared device.
  const mine = !parsed.data.owner || parsed.data.owner === user.id;
  const state = await syncProgress(db, user.id, mine ? parsed.data.state : null);
  return json({ userId: user.id, state });
};
