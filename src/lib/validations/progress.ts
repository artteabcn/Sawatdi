import { z } from 'zod';

const slug = z.string().max(80);
const time = z.string().max(40);
const n = z.number().finite();

export const ProgressSchema = z.object({
  lessons: z.record(slug, z.object({ slug, completed: z.boolean(), score: n, lastSeenAt: time })),
  cards: z.record(z.string().max(120), z.object({ id: z.string().max(120), interval: n, ease: n, due: n, reps: n, lapses: n, reviewedAt: n.optional() })),
  quizzes: z.array(z.object({ slug, correct: n, total: n, takenAt: time })).max(50),
  streakDays: n,
  lastActiveDate: time
});

export const SyncSchema = z.object({
  /** The account this device's data belongs to, if it has been signed in before. */
  owner: z.string().max(80).nullable(),
  state: ProgressSchema
});

export type ProgressState = z.infer<typeof ProgressSchema>;
