// Database queries for accounts.
import { and, count, eq, gt, lt } from 'drizzle-orm';
import { loginAttemptsTable, sessionsTable, userProgressTable, usersTable } from '../db/schema.js';
import type { AuthUser, UserRole } from './auth.js';
import type { AppDb } from './db.js';
import { emptyProgress, mergeProgress } from './progress-merge.js';
import { ProgressSchema, type ProgressState } from './validations/progress.js';

const WINDOW_MS = 15 * 60_000;
const MAX_FAILURES = 10;

export async function tooManyFailures(db: AppDb, email: string): Promise<boolean> {
  const since = new Date(Date.now() - WINDOW_MS).toISOString();
  const [row] = await db
    .select({ value: count() })
    .from(loginAttemptsTable)
    .where(and(eq(loginAttemptsTable.email, email), gt(loginAttemptsTable.createdAt, since)))
    .all();
  return (row?.value ?? 0) >= MAX_FAILURES;
}

export async function recordFailure(db: AppDb, email: string): Promise<void> {
  const now = new Date();
  await db.delete(loginAttemptsTable).where(lt(loginAttemptsTable.createdAt, new Date(now.getTime() - WINDOW_MS).toISOString())).execute();
  const stamp = now.toISOString();
  await db.insert(loginAttemptsTable).values({ id: crypto.randomUUID(), email, createdAt: stamp, updatedAt: stamp }).execute();
}

export interface GoogleProfile {
  sub: string;
  email: string;
  name: string;
}

/** Find or create the account for a Google-verified email address. */
export async function upsertGoogleUser(db: AppDb, profile: GoogleProfile, locale: string, adminEmail: string): Promise<AuthUser> {
  const email = profile.email.trim().toLowerCase();
  const now = new Date().toISOString();
  // ADMIN_EMAIL holds one address or several, separated by commas.
  const isAdmin = adminEmail.toLowerCase().split(/[,;\s]+/).includes(email);

  const [bySub] = await db.select().from(usersTable).where(eq(usersTable.googleSub, profile.sub)).all();
  const [byEmail] = bySub ? [bySub] : await db.select().from(usersTable).where(eq(usersTable.email, email)).all();

  if (byEmail) {
    const role: UserRole = isAdmin ? 'admin' : (byEmail.role as UserRole);
    if (!byEmail.googleSub) {
      // Nobody proved they owned this address when the password was set, so
      // Google's proof replaces it and signs out anyone using it.
      await db.delete(sessionsTable).where(eq(sessionsTable.userId, byEmail.id)).execute();
      await db.update(usersTable).set({ googleSub: profile.sub, passwordHash: '', role, updatedAt: now }).where(eq(usersTable.id, byEmail.id)).execute();
    } else if (role !== byEmail.role) {
      await db.update(usersTable).set({ role, updatedAt: now }).where(eq(usersTable.id, byEmail.id)).execute();
    }
    return { id: byEmail.id, email: byEmail.email, displayName: byEmail.displayName, role, locale: byEmail.locale };
  }

  const user = {
    id: crypto.randomUUID(),
    email,
    displayName: profile.name.slice(0, 60) || email.split('@')[0]!,
    role: (isAdmin ? 'admin' : 'user') as UserRole,
    locale
  };
  await db.insert(usersTable).values({ ...user, passwordHash: '', googleSub: profile.sub, createdAt: now, updatedAt: now }).execute();
  return user;
}

/** Merge a device's progress into the account and return the result. */
export async function syncProgress(db: AppDb, userId: string, incoming: ProgressState | null): Promise<ProgressState> {
  const [row] = await db.select({ data: userProgressTable.data }).from(userProgressTable).where(eq(userProgressTable.userId, userId)).all();
  const parsed = row ? ProgressSchema.safeParse(JSON.parse(row.data)) : undefined;
  const stored = parsed?.success ? parsed.data : emptyProgress();
  const merged = incoming ? mergeProgress(stored, incoming) : stored;

  const now = new Date().toISOString();
  const data = JSON.stringify(merged);
  await db
    .insert(userProgressTable)
    .values({ userId, data, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({ target: userProgressTable.userId, set: { data, updatedAt: now } })
    .execute();
  return merged;
}
