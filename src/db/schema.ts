import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const usersTable = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  displayName: text('display_name').notNull(),
  role: text('role', { enum: ['user', 'admin'] }).notNull().default('user'),
  locale: text('locale').notNull().default('en'),
  googleSub: text('google_sub').unique(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const sessionsTable = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: text('expires_at').notNull(),
  createdAt: text('created_at').notNull()
});

export const todosTable = sqliteTable('todos', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  text: text('text').notNull(),
  completed: int('completed', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const lessonsTable = sqliteTable('lessons', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  level: text('level', { enum: ['beginner', 'intermediate', 'advanced'] }).notNull(),
  unit: text('unit').notNull(),
  description: text('description').notNull(),
  duration: int('duration').notNull(),
  objectives: text('objectives').notNull(),
  tags: text('tags').notNull(),
  publishedAt: text('published_at').notNull(),
  body: text('body').notNull(),
  sortOrder: int('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const flashcardDecksTable = sqliteTable('flashcard_decks', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  cards: text('cards').notNull(),
  sortOrder: int('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const quizzesTable = sqliteTable('quizzes', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  questions: text('questions').notNull(),
  sortOrder: int('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const situationsTable = sqliteTable('situations', {
  id: text('id').primaryKey(),
  icon: text('icon').notNull(),
  title: text('title').notNull(),
  moduleCount: int('module_count').notNull().default(0),
  sortOrder: int('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const userProgressTable = sqliteTable('user_progress', {
  userId: text('user_id').primaryKey(),
  data: text('data').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const loginAttemptsTable = sqliteTable('login_attempts', {
  id: text('id').primaryKey(),
  email: text('email').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});

export const passwordResetsTable = sqliteTable('password_resets', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: text('expires_at').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
});
