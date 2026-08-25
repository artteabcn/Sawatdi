import type { UserRole } from './auth.js';
import type { FlashcardCard, LessonLevel, QuizQuestion, QuizQuestionKind } from './content.js';

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface ApiErrorPayload {
  error: string;
  issues?: ValidationIssue[];
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  displayName: string;
  locale: string;
}

export interface ProfileUpdatePayload {
  displayName?: string;
  locale?: string;
}

export interface TodoCreatePayload {
  text: string;
}

export interface TodoUpdatePayload {
  id: string;
  text?: string;
  completed?: boolean;
}

export interface AdminUserPayload {
  email: string;
  password: string;
  displayName: string;
  locale: string;
  role: UserRole;
}

export interface LessonPayload {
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

export interface FlashcardDeckPayload {
  slug: string;
  cards: FlashcardCard[];
  sortOrder: number;
}

export interface QuizPayload {
  slug: string;
  title: string;
  questions: QuizQuestion[];
  sortOrder: number;
}

export interface SituationPayload {
  icon: string;
  title: string;
  moduleCount: number;
  sortOrder: number;
}

export function createErrorPayload(error: string, issues?: ValidationIssue[]): ApiErrorPayload {
  return issues && issues.length > 0 ? { error, issues } : { error };
}

export function ensureString(value: unknown, field: string, minLength = 1): string {
  if (typeof value !== 'string' || value.trim().length < minLength) {
    throw new Error(`${field} must be a non-empty string.`);
  }
  return value.trim();
}

export function ensureOptionalString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new Error(`${field} must be a string.`);
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function ensureBoolean(value: unknown, field: string): boolean {
  if (typeof value !== 'boolean') {
    throw new Error(`${field} must be a boolean.`);
  }
  return value;
}

export function ensureEmail(value: unknown, field = 'email'): string {
  const email = ensureString(value, field);
  if (!isValidEmail(email)) {
    throw new Error(`${field} must be a valid email address.`);
  }
  return email.toLowerCase();
}

export function readJsonBody<T = Record<string, unknown>>(request: Request): Promise<T> {
  return request.json().catch(() => {
    throw new Error('The request body must be valid JSON.');
  }) as Promise<T>;
}

export function parseBodyOrThrow<T>(request: Request, mapper: (body: unknown) => T): Promise<T> {
  return readJsonBody(request).then(mapper);
}

export function isValidEmail(value: string): boolean {
  return /.+@.+\..+/.test(value);
}

export function validateLoginPayload(body: unknown): LoginPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  return {
    email: ensureEmail(payload.email, 'email'),
    password: ensureString(payload.password, 'password', 6)
  };
}

export function validateSignupPayload(body: unknown): SignupPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  return {
    email: ensureEmail(payload.email, 'email'),
    password: ensureString(payload.password, 'password', 6),
    displayName: ensureString(payload.displayName, 'displayName', 2),
    locale: ensureOptionalString(payload.locale, 'locale') ?? 'en'
  };
}

export function validateProfileUpdatePayload(body: unknown): ProfileUpdatePayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  return {
    displayName: ensureOptionalString(payload.displayName, 'displayName'),
    locale: ensureOptionalString(payload.locale, 'locale')
  };
}

export function validateTodoCreatePayload(body: unknown): TodoCreatePayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  return {
    text: ensureString(payload.text, 'text', 3)
  };
}

export function validateTodoUpdatePayload(body: unknown): TodoUpdatePayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  const id = ensureString(payload.id, 'id');
  const completed = payload.completed === undefined ? undefined : ensureBoolean(payload.completed, 'completed');
  const text = payload.text === undefined ? undefined : ensureString(payload.text, 'text', 1);
  if (completed === undefined && text === undefined) {
    throw new Error('At least one of text or completed must be provided.');
  }
  return { id, completed, text };
}

export function validateAdminUserPayload(body: unknown): AdminUserPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  const role = ensureString(payload.role, 'role');
  if (role !== 'user' && role !== 'admin') {
    throw new Error('role must be either user or admin.');
  }
  return {
    email: ensureEmail(payload.email, 'email'),
    displayName: ensureString(payload.displayName, 'displayName', 3),
    locale: ensureString(payload.locale, 'locale', 2),
    role: role as UserRole,
    password: ensureString(payload.password, 'password', 6)
  };
}

export function ensureNumber(value: unknown, field: string): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error(`${field} must be a number.`);
  }
  return value;
}

export function ensureOptionalNumber(value: unknown, field: string, fallback: number): number {
  return value === undefined || value === null ? fallback : ensureNumber(value, field);
}

export function ensureSlug(value: unknown, field = 'slug'): string {
  const slug = ensureString(value, field, 2).toLowerCase();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${field} must contain only lowercase letters, numbers, and hyphens.`);
  }
  return slug;
}

export function ensureStringArray(value: unknown, field: string): string[] {
  if (!Array.isArray(value)) {
    throw new Error(`${field} must be an array of strings.`);
  }
  return value.map((entry, index) => ensureString(entry, `${field}[${index}]`));
}

export function ensureOptionalStringArray(value: unknown, field: string): string[] | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  const arr = ensureStringArray(value, field);
  return arr.length > 0 ? arr : undefined;
}

function ensureFlashcardCard(value: unknown, index: number): FlashcardCard {
  if (!value || typeof value !== 'object') {
    throw new Error(`cards[${index}] must be an object.`);
  }
  const card = value as Record<string, unknown>;
  return {
    id: ensureString(card.id, `cards[${index}].id`),
    front: ensureString(card.front, `cards[${index}].front`),
    back: ensureString(card.back, `cards[${index}].back`),
    phonetic: ensureOptionalString(card.phonetic, `cards[${index}].phonetic`),
    examples: ensureOptionalStringArray(card.examples, `cards[${index}].examples`)
  };
}

function ensureQuizQuestion(value: unknown, index: number): QuizQuestion {
  if (!value || typeof value !== 'object') {
    throw new Error(`questions[${index}] must be an object.`);
  }
  const question = value as Record<string, unknown>;
  const kind = ensureString(question.kind, `questions[${index}].kind`);
  if (kind !== 'multiple-choice' && kind !== 'true-false' && kind !== 'type-answer') {
    throw new Error(`questions[${index}].kind must be multiple-choice, true-false, or type-answer.`);
  }
  return {
    id: ensureString(question.id, `questions[${index}].id`),
    kind: kind as QuizQuestionKind,
    prompt: ensureString(question.prompt, `questions[${index}].prompt`),
    promptThai: ensureOptionalString(question.promptThai, `questions[${index}].promptThai`),
    options: ensureOptionalStringArray(question.options, `questions[${index}].options`),
    answer: ensureString(question.answer, `questions[${index}].answer`),
    explanation: ensureOptionalString(question.explanation, `questions[${index}].explanation`)
  };
}

export function validateLessonPayload(body: unknown): LessonPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  const level = ensureString(payload.level, 'level');
  if (level !== 'beginner' && level !== 'intermediate' && level !== 'advanced') {
    throw new Error('level must be beginner, intermediate, or advanced.');
  }
  return {
    slug: ensureSlug(payload.slug),
    title: ensureString(payload.title, 'title', 2),
    level: level as LessonLevel,
    unit: ensureString(payload.unit, 'unit', 2),
    description: ensureString(payload.description, 'description', 2),
    duration: ensureNumber(payload.duration, 'duration'),
    objectives: ensureStringArray(payload.objectives, 'objectives'),
    tags: ensureStringArray(payload.tags, 'tags'),
    publishedAt: ensureString(payload.publishedAt, 'publishedAt', 4),
    body: ensureString(payload.body, 'body', 1),
    sortOrder: ensureOptionalNumber(payload.sortOrder, 'sortOrder', 0)
  };
}

export function validateFlashcardDeckPayload(body: unknown): FlashcardDeckPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  if (!Array.isArray(payload.cards) || payload.cards.length === 0) {
    throw new Error('cards must be a non-empty array.');
  }
  return {
    slug: ensureSlug(payload.slug),
    cards: payload.cards.map((card, index) => ensureFlashcardCard(card, index)),
    sortOrder: ensureOptionalNumber(payload.sortOrder, 'sortOrder', 0)
  };
}

export function validateQuizPayload(body: unknown): QuizPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  if (!Array.isArray(payload.questions) || payload.questions.length === 0) {
    throw new Error('questions must be a non-empty array.');
  }
  return {
    slug: ensureSlug(payload.slug),
    title: ensureString(payload.title, 'title', 2),
    questions: payload.questions.map((question, index) => ensureQuizQuestion(question, index)),
    sortOrder: ensureOptionalNumber(payload.sortOrder, 'sortOrder', 0)
  };
}

export function validateSituationPayload(body: unknown): SituationPayload {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be an object.');
  }
  const payload = body as Record<string, unknown>;
  return {
    icon: ensureString(payload.icon, 'icon', 2),
    title: ensureString(payload.title, 'title', 1),
    moduleCount: ensureNumber(payload.moduleCount, 'moduleCount'),
    sortOrder: ensureOptionalNumber(payload.sortOrder, 'sortOrder', 0)
  };
}
