import type { UserRole } from './auth.js';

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
