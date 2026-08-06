import { drizzle, type DrizzleD1Database } from 'drizzle-orm/d1';
import type { D1Database } from '@cloudflare/workers-types';
import * as schema from '../db/schema.js';

export type AppDb = DrizzleD1Database<typeof schema>;

export function createDbClient(db: D1Database | undefined): AppDb | null {
  if (!db) {
    return null;
  }

  return drizzle(db, { schema });
}
