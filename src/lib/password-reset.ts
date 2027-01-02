// Database queries for the "forgot password" links.
import { and, count, eq, gt, lt } from 'drizzle-orm';
import { loginAttemptsTable, passwordResetsTable, sessionsTable, usersTable } from '../db/schema.js';
import type { AppDb } from './db.js';
import { hashPassword, sha256Hex } from './password.js';

const LIFETIME_MS = 60 * 60_000;
const MAX_PER_HOUR = 3;

export interface ResetRequest {
  token: string;
  email: string;
}

/** A new link for this address, or null if it has no account or asked too often. */
export async function createReset(db: AppDb, email: string): Promise<ResetRequest | null> {
  const address = email.trim().toLowerCase();
  const now = new Date();
  await db.delete(passwordResetsTable).where(lt(passwordResetsTable.expiresAt, now.toISOString())).execute();
  const [user] = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, address)).all();
  if (!user) return null;

  const [sent] = await db
    .select({ value: count() })
    .from(passwordResetsTable)
    .where(and(eq(passwordResetsTable.userId, user.id), gt(passwordResetsTable.createdAt, new Date(now.getTime() - LIFETIME_MS).toISOString())))
    .all();
  if ((sent?.value ?? 0) >= MAX_PER_HOUR) return null;

  const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replace(/-/g, '');
  const stamp = now.toISOString();
  await db
    .insert(passwordResetsTable)
    .values({ id: crypto.randomUUID(), userId: user.id, tokenHash: await sha256Hex(token), expiresAt: new Date(now.getTime() + LIFETIME_MS).toISOString(), createdAt: stamp, updatedAt: stamp })
    .execute();
  return { token, email: address };
}

/** Set the new password. Every link and signed-in device of the account is dropped. */
export async function useReset(db: AppDb, token: string, password: string): Promise<boolean> {
  const now = new Date().toISOString();
  // Deleting first means a link works once, even if it is sent twice at the same moment.
  const used = await db
    .delete(passwordResetsTable)
    .where(and(eq(passwordResetsTable.tokenHash, await sha256Hex(token)), gt(passwordResetsTable.expiresAt, now)))
    .returning()
    .get();
  if (!used) return false;

  const user = await db
    .update(usersTable)
    .set({ passwordHash: await hashPassword(password), updatedAt: now })
    .where(eq(usersTable.id, used.userId))
    .returning()
    .get();
  if (!user) return false;
  await db.delete(passwordResetsTable).where(eq(passwordResetsTable.userId, user.id)).execute();
  await db.delete(sessionsTable).where(eq(sessionsTable.userId, user.id)).execute();
  await db.delete(loginAttemptsTable).where(eq(loginAttemptsTable.email, user.email)).execute();
  return true;
}
