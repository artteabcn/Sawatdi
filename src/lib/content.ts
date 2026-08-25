import { eq } from 'drizzle-orm';
import { flashcardDecksTable, lessonsTable, quizzesTable, situationsTable } from '../db/schema.js';
import type { AppDb } from './db.js';

export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  level: LessonLevel;
  unit: string;
  description: string;
  duration: number;
  objectives: string[];
  tags: string[];
  publishedAt: string;
  body: string;
  sortOrder: number;
}

export interface LessonInput {
  slug: string;
  title: string;
  level: LessonLevel;
  unit: string;
  description: string;
  duration: number;
  objectives: string[];
  tags: string[];
  publishedAt: string;
  body: string;
  sortOrder: number;
}

export interface FlashcardCard {
  id: string;
  front: string;
  back: string;
  phonetic?: string;
  examples?: string[];
}

export interface FlashcardDeck {
  id: string;
  slug: string;
  cards: FlashcardCard[];
  sortOrder: number;
}

export interface FlashcardDeckInput {
  slug: string;
  cards: FlashcardCard[];
  sortOrder: number;
}

export type QuizQuestionKind = 'multiple-choice' | 'true-false' | 'type-answer';

export interface QuizQuestion {
  id: string;
  kind: QuizQuestionKind;
  prompt: string;
  promptThai?: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

export interface Quiz {
  id: string;
  slug: string;
  title: string;
  questions: QuizQuestion[];
  sortOrder: number;
}

export interface QuizInput {
  slug: string;
  title: string;
  questions: QuizQuestion[];
  sortOrder: number;
}

export interface Situation {
  id: string;
  icon: string;
  title: string;
  moduleCount: number;
  sortOrder: number;
}

export interface SituationInput {
  icon: string;
  title: string;
  moduleCount: number;
  sortOrder: number;
}

function nowIso(): string {
  return new Date().toISOString();
}

function newId(): string {
  return crypto.randomUUID();
}

function rowToLesson(row: typeof lessonsTable.$inferSelect): Lesson {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    level: row.level as LessonLevel,
    unit: row.unit,
    description: row.description,
    duration: row.duration,
    objectives: JSON.parse(row.objectives),
    tags: JSON.parse(row.tags),
    publishedAt: row.publishedAt,
    body: row.body,
    sortOrder: row.sortOrder
  };
}

export async function listLessons(db: AppDb): Promise<Lesson[]> {
  const rows = await db.select().from(lessonsTable).orderBy(lessonsTable.sortOrder).all();
  return rows.map(rowToLesson);
}

export async function getLessonBySlug(db: AppDb, slug: string): Promise<Lesson | null> {
  const rows = await db.select().from(lessonsTable).where(eq(lessonsTable.slug, slug)).limit(1).all();
  return rows[0] ? rowToLesson(rows[0]) : null;
}

export async function createLesson(db: AppDb, input: LessonInput): Promise<Lesson> {
  const now = nowIso();
  const row = {
    id: newId(),
    slug: input.slug,
    title: input.title,
    level: input.level,
    unit: input.unit,
    description: input.description,
    duration: input.duration,
    objectives: JSON.stringify(input.objectives),
    tags: JSON.stringify(input.tags),
    publishedAt: input.publishedAt,
    body: input.body,
    sortOrder: input.sortOrder,
    createdAt: now,
    updatedAt: now
  };
  await db.insert(lessonsTable).values(row).execute();
  return rowToLesson(row);
}

export async function updateLesson(db: AppDb, id: string, input: LessonInput): Promise<Lesson | null> {
  const updated = await db
    .update(lessonsTable)
    .set({
      slug: input.slug,
      title: input.title,
      level: input.level,
      unit: input.unit,
      description: input.description,
      duration: input.duration,
      objectives: JSON.stringify(input.objectives),
      tags: JSON.stringify(input.tags),
      publishedAt: input.publishedAt,
      body: input.body,
      sortOrder: input.sortOrder,
      updatedAt: nowIso()
    })
    .where(eq(lessonsTable.id, id))
    .returning()
    .get();
  return updated ? rowToLesson(updated) : null;
}

export async function deleteLesson(db: AppDb, id: string): Promise<boolean> {
  const deleted = await db.delete(lessonsTable).where(eq(lessonsTable.id, id)).returning().get();
  return Boolean(deleted);
}

function rowToDeck(row: typeof flashcardDecksTable.$inferSelect): FlashcardDeck {
  return { id: row.id, slug: row.slug, cards: JSON.parse(row.cards), sortOrder: row.sortOrder };
}

export async function listFlashcardDecks(db: AppDb): Promise<FlashcardDeck[]> {
  const rows = await db.select().from(flashcardDecksTable).orderBy(flashcardDecksTable.sortOrder).all();
  return rows.map(rowToDeck);
}

export async function getFlashcardDeckBySlug(db: AppDb, slug: string): Promise<FlashcardDeck | null> {
  const rows = await db.select().from(flashcardDecksTable).where(eq(flashcardDecksTable.slug, slug)).limit(1).all();
  return rows[0] ? rowToDeck(rows[0]) : null;
}

export async function createFlashcardDeck(db: AppDb, input: FlashcardDeckInput): Promise<FlashcardDeck> {
  const now = nowIso();
  const row = { id: newId(), slug: input.slug, cards: JSON.stringify(input.cards), sortOrder: input.sortOrder, createdAt: now, updatedAt: now };
  await db.insert(flashcardDecksTable).values(row).execute();
  return rowToDeck(row);
}

export async function updateFlashcardDeck(db: AppDb, id: string, input: FlashcardDeckInput): Promise<FlashcardDeck | null> {
  const updated = await db
    .update(flashcardDecksTable)
    .set({ slug: input.slug, cards: JSON.stringify(input.cards), sortOrder: input.sortOrder, updatedAt: nowIso() })
    .where(eq(flashcardDecksTable.id, id))
    .returning()
    .get();
  return updated ? rowToDeck(updated) : null;
}

export async function deleteFlashcardDeck(db: AppDb, id: string): Promise<boolean> {
  const deleted = await db.delete(flashcardDecksTable).where(eq(flashcardDecksTable.id, id)).returning().get();
  return Boolean(deleted);
}

function rowToQuiz(row: typeof quizzesTable.$inferSelect): Quiz {
  return { id: row.id, slug: row.slug, title: row.title, questions: JSON.parse(row.questions), sortOrder: row.sortOrder };
}

export async function listQuizzes(db: AppDb): Promise<Quiz[]> {
  const rows = await db.select().from(quizzesTable).orderBy(quizzesTable.sortOrder).all();
  return rows.map(rowToQuiz);
}

export async function getQuizBySlug(db: AppDb, slug: string): Promise<Quiz | null> {
  const rows = await db.select().from(quizzesTable).where(eq(quizzesTable.slug, slug)).limit(1).all();
  return rows[0] ? rowToQuiz(rows[0]) : null;
}

export async function createQuiz(db: AppDb, input: QuizInput): Promise<Quiz> {
  const now = nowIso();
  const row = { id: newId(), slug: input.slug, title: input.title, questions: JSON.stringify(input.questions), sortOrder: input.sortOrder, createdAt: now, updatedAt: now };
  await db.insert(quizzesTable).values(row).execute();
  return rowToQuiz(row);
}

export async function updateQuiz(db: AppDb, id: string, input: QuizInput): Promise<Quiz | null> {
  const updated = await db
    .update(quizzesTable)
    .set({ slug: input.slug, title: input.title, questions: JSON.stringify(input.questions), sortOrder: input.sortOrder, updatedAt: nowIso() })
    .where(eq(quizzesTable.id, id))
    .returning()
    .get();
  return updated ? rowToQuiz(updated) : null;
}

export async function deleteQuiz(db: AppDb, id: string): Promise<boolean> {
  const deleted = await db.delete(quizzesTable).where(eq(quizzesTable.id, id)).returning().get();
  return Boolean(deleted);
}

function rowToSituation(row: typeof situationsTable.$inferSelect): Situation {
  return { id: row.id, icon: row.icon, title: row.title, moduleCount: row.moduleCount, sortOrder: row.sortOrder };
}

export async function listSituations(db: AppDb): Promise<Situation[]> {
  const rows = await db.select().from(situationsTable).orderBy(situationsTable.sortOrder).all();
  return rows.map(rowToSituation);
}

export async function createSituation(db: AppDb, input: SituationInput): Promise<Situation> {
  const now = nowIso();
  const row = { id: newId(), icon: input.icon, title: input.title, moduleCount: input.moduleCount, sortOrder: input.sortOrder, createdAt: now, updatedAt: now };
  await db.insert(situationsTable).values(row).execute();
  return rowToSituation(row);
}

export async function updateSituation(db: AppDb, id: string, input: SituationInput): Promise<Situation | null> {
  const updated = await db
    .update(situationsTable)
    .set({ icon: input.icon, title: input.title, moduleCount: input.moduleCount, sortOrder: input.sortOrder, updatedAt: nowIso() })
    .where(eq(situationsTable.id, id))
    .returning()
    .get();
  return updated ? rowToSituation(updated) : null;
}

export async function deleteSituation(db: AppDb, id: string): Promise<boolean> {
  const deleted = await db.delete(situationsTable).where(eq(situationsTable.id, id)).returning().get();
  return Boolean(deleted);
}
