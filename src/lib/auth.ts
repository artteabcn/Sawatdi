import { and, eq, gt } from 'drizzle-orm';
import { createHash, randomUUID } from 'node:crypto';
import type { APIRoute } from 'astro';
import { sessionsTable, usersTable } from '../db/schema.js';
import { createDbClient } from './db.js';

export type UserRole = 'user' | 'admin';

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  locale: string;
};

export interface AuthSessionRecord {
  token: string;
  user: AuthUser;
}

function makeCookieHeader(token: string, request: Request): string {
  const isSecure = request.url.startsWith('https://');
  const parts = [`sawatdi_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`];
  if (isSecure) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

function parseCookies(header: string | null): Record<string, string> {
  if (!header) {
    return {};
  }
  return Object.fromEntries(
    header
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const [key, ...rest] = part.split('=');
        return [key, rest.join('=')] as [string, string];
      })
  );
}

function buildPasswordHash(password: string): string {
  const hash = createHash('sha256').update(password).digest('hex');
  return `sha256:${hash}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  return buildPasswordHash(password) === storedHash;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function ensureBootstrapUsers(db: ReturnType<typeof createDbClient>) {
  if (!db) {
    return;
  }

  const existing = await db.select({ id: usersTable.id }).from(usersTable).limit(1).all();
  if (existing.length > 0) {
    return;
  }

  const now = new Date().toISOString();
  const seedUsers = [
    {
      id: 'demo-user',
      email: 'learner@example.com',
      passwordHash: buildPasswordHash('demo-pass'),
      displayName: 'Demo Learner',
      role: 'user' as const,
      locale: 'en',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'demo-admin',
      email: 'admin@example.com',
      passwordHash: buildPasswordHash('admin-pass'),
      displayName: 'Demo Admin',
      role: 'admin' as const,
      locale: 'en',
      createdAt: now,
      updatedAt: now
    }
  ];

  await db.insert(usersTable).values(seedUsers).execute();
}

export async function getDbFromContext(context: Parameters<APIRoute>[0]): Promise<ReturnType<typeof createDbClient>> {
  const runtime = context.locals?.runtime;
  const dbClient = createDbClient(runtime?.env?.DB);
  if (dbClient) {
    await ensureBootstrapUsers(dbClient);
  }
  return dbClient;
}

export async function createSession(context: Parameters<APIRoute>[0], user: AuthUser): Promise<AuthSessionRecord> {
  const db = await getDbFromContext(context);
  const token = randomUUID();
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();

  if (db) {
    await db.insert(sessionsTable).values({
      id: randomUUID(),
      userId: user.id,
      tokenHash,
      expiresAt,
      createdAt: now
    }).execute();
  }

  return { token, user };
}

export async function getSessionFromRequest(context: Parameters<APIRoute>[0]): Promise<AuthUser | null> {
  const db = await getDbFromContext(context);
  const cookieHeader = context.request.headers.get('cookie');
  const cookies = parseCookies(cookieHeader);
  const token = cookies.sawatdi_session;
  if (!token || !db) {
    return null;
  }

  const tokenHash = createHash('sha256').update(token).digest('hex');
  const sessions = await db.select({ userId: sessionsTable.userId }).from(sessionsTable).where(and(eq(sessionsTable.tokenHash, tokenHash), gt(sessionsTable.expiresAt, new Date().toISOString()))).all();
  if (!sessions[0]) {
    return null;
  }

  const userRows = await db.select({ id: usersTable.id, email: usersTable.email, displayName: usersTable.displayName, role: usersTable.role, locale: usersTable.locale }).from(usersTable).where(eq(usersTable.id, sessions[0].userId)).all();
  const user = userRows[0];
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role as 'user' | 'admin',
    locale: user.locale
  };
}

export async function loginUser(context: Parameters<APIRoute>[0], email: string, password: string): Promise<AuthUser | null> {
  const db = await getDbFromContext(context);
  if (!db) {
    return null;
  }

  const normalizedEmail = normalizeEmail(email);
  const users = await db.select({ id: usersTable.id, email: usersTable.email, displayName: usersTable.displayName, role: usersTable.role, locale: usersTable.locale, passwordHash: usersTable.passwordHash }).from(usersTable).where(eq(usersTable.email, normalizedEmail)).all();
  const user = users[0];
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role as 'user' | 'admin',
    locale: user.locale
  };
}

export type RegisterResult =
  | { ok: true; user: AuthUser }
  | { ok: false; reason: 'email-taken' | 'unavailable' };

export async function registerUser(
  context: Parameters<APIRoute>[0],
  input: { email: string; password: string; displayName: string; locale: string }
): Promise<RegisterResult> {
  const db = await getDbFromContext(context);
  if (!db) {
    return { ok: false, reason: 'unavailable' };
  }

  const normalizedEmail = normalizeEmail(input.email);
  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, normalizedEmail)).limit(1).all();
  if (existing.length > 0) {
    return { ok: false, reason: 'email-taken' };
  }

  const now = new Date().toISOString();
  const user = {
    id: randomUUID(),
    email: normalizedEmail,
    passwordHash: buildPasswordHash(input.password),
    displayName: input.displayName,
    role: 'user' as const,
    locale: input.locale,
    createdAt: now,
    updatedAt: now
  };

  try {
    await db.insert(usersTable).values(user).execute();
  } catch {
    return { ok: false, reason: 'email-taken' };
  }

  return {
    ok: true,
    user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role, locale: user.locale }
  };
}

export function getSessionCookieHeader(token: string, request: Request): string {
  return makeCookieHeader(token, request);
}

export function clearSessionCookieHeader(request: Request): string {
  const isSecure = request.url.startsWith('https://');
  const parts = ['sawatdi_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'];
  if (isSecure) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export async function invalidateSession(context: Parameters<APIRoute>[0]): Promise<void> {
  const db = await getDbFromContext(context);
  const cookieHeader = context.request.headers.get('cookie');
  const token = parseCookies(cookieHeader).sawatdi_session;
  if (!token || !db) {
    return;
  }

  const tokenHash = createHash('sha256').update(token).digest('hex');
  await db.delete(sessionsTable).where(eq(sessionsTable.tokenHash, tokenHash)).execute();
}
