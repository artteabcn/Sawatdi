export type UserRole = 'user' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  locale: string;
  createdAt: string;
  updatedAt: string;
}

export interface TodoItem {
  id: string;
  userId: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  token: string;
  userId: string;
  createdAt: string;
}

export interface UserCredential {
  userId: string;
  password: string;
}

export interface UserProfileUpdate {
  displayName?: string;
  locale?: string;
  role?: UserRole;
}

export interface BackendState {
  users: UserProfile[];
  todos: TodoItem[];
  credentials: UserCredential[];
  sessions: AuthSession[];
}

function buildTimestamp(): string {
  return new Date().toISOString();
}

function buildSessionToken(): string {
  return `session-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createDemoUsers(): UserProfile[] {
  const now = buildTimestamp();
  return [
    {
      id: 'demo-user',
      email: 'learner@example.com',
      displayName: 'Demo Learner',
      role: 'user',
      locale: 'en',
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'demo-admin',
      email: 'admin@example.com',
      displayName: 'Demo Admin',
      role: 'admin',
      locale: 'en',
      createdAt: now,
      updatedAt: now
    }
  ];
}

function createDemoTodos(userId: string): TodoItem[] {
  const now = buildTimestamp();
  return [
    {
      id: 'demo-todo-1',
      userId,
      text: 'Review Thai tones',
      completed: false,
      createdAt: now,
      updatedAt: now
    },
    {
      id: 'demo-todo-2',
      userId,
      text: 'Practice street food phrases',
      completed: true,
      createdAt: now,
      updatedAt: now
    }
  ];
}

function createDemoCredentials(users: UserProfile[]): UserCredential[] {
  return [
    { userId: users[0].id, password: 'demo-pass' },
    { userId: users[1].id, password: 'admin-pass' }
  ];
}

export function createBackendState(): BackendState {
  const users = createDemoUsers();
  return {
    users,
    todos: createDemoTodos(users[0].id),
    credentials: createDemoCredentials(users),
    sessions: []
  };
}

const state = createBackendState();

export function getBackendState(): BackendState {
  return state;
}

export function findUserById(userId: string): UserProfile | undefined {
  return state.users.find((user) => user.id === userId);
}

export function findUserByEmail(email: string): UserProfile | undefined {
  return state.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function authenticateUser(email: string, password: string): { user: UserProfile; token: string } | undefined {
  const user = findUserByEmail(email);
  if (!user) {
    return undefined;
  }
  const credential = state.credentials.find((entry) => entry.userId === user.id && entry.password === password);
  if (!credential) {
    return undefined;
  }

  const token = buildSessionToken();
  state.sessions.push({ token, userId: user.id, createdAt: buildTimestamp() });
  return { user, token };
}

export function getUserFromToken(token: string): UserProfile | undefined {
  const session = state.sessions.find((entry) => entry.token === token);
  if (!session) {
    return undefined;
  }
  return findUserById(session.userId);
}

export function revokeSessionByToken(token: string): boolean {
  const beforeCount = state.sessions.length;
  state.sessions = state.sessions.filter((session) => session.token !== token);
  return state.sessions.length < beforeCount;
}

export function requireAdminUser(token: string): UserProfile | undefined {
  const user = getUserFromToken(token);
  return user?.role === 'admin' ? user : undefined;
}

export function listTodosForUser(userId: string): TodoItem[] {
  return state.todos.filter((todo) => todo.userId === userId);
}

export function createTodoForUser(userId: string, text: string): TodoItem {
  const now = buildTimestamp();
  const todo: TodoItem = {
    id: `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    userId,
    text,
    completed: false,
    createdAt: now,
    updatedAt: now
  };
  state.todos.unshift(todo);
  return todo;
}

export function updateTodoForUser(todoId: string, userId: string, changes: Partial<Pick<TodoItem, 'text' | 'completed'>>): TodoItem | undefined {
  const todo = state.todos.find((entry) => entry.id === todoId && entry.userId === userId);
  if (!todo) {
    return undefined;
  }
  Object.assign(todo, changes, { updatedAt: buildTimestamp() });
  return todo;
}

export function deleteTodoForUser(todoId: string, userId: string): boolean {
  const beforeCount = state.todos.length;
  state.todos = state.todos.filter((todo) => !(todo.id === todoId && todo.userId === userId));
  return state.todos.length < beforeCount;
}

export function listAllUsers(): UserProfile[] {
  return [...state.users];
}

export function createUserProfile(input: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>): UserProfile {
  const now = buildTimestamp();
  const user: UserProfile = {
    id: `user-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    ...input,
    createdAt: now,
    updatedAt: now
  };
  state.users.push(user);
  return user;
}

export function createUserWithPassword(input: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>, password: string): UserProfile {
  const user = createUserProfile(input);
  state.credentials.push({ userId: user.id, password });
  return user;
}

export function updateUserProfile(userId: string, updates: UserProfileUpdate): UserProfile | undefined {
  const user = findUserById(userId);
  if (!user) {
    return undefined;
  }
  Object.assign(user, updates, { updatedAt: buildTimestamp() });
  return user;
}

export function setUserRole(userId: string, role: UserRole): UserProfile | undefined {
  if (role !== 'user' && role !== 'admin') {
    return undefined;
  }
  const user = findUserById(userId);
  if (!user) {
    return undefined;
  }
  user.role = role;
  user.updatedAt = buildTimestamp();
  return user;
}

export function deleteUserById(userId: string): boolean {
  const beforeCount = state.users.length;
  state.users = state.users.filter((user) => user.id !== userId);
  state.credentials = state.credentials.filter((credential) => credential.userId !== userId);
  state.sessions = state.sessions.filter((session) => session.userId !== userId);
  state.todos = state.todos.filter((todo) => todo.userId !== userId);
  return state.users.length < beforeCount;
}
