import { atom, computed } from 'nanostores';
import type { LessonProgress, CardSchedulingState, QuizResult } from '../types/index.js';

const STORAGE_KEY = 'sawatdi:progress';

export interface ProgressState {
  lessons: Record<string, LessonProgress>;
  cards: Record<string, CardSchedulingState>;
  quizzes: QuizResult[];
  streakDays: number;
  lastActiveDate: string;
}

function empty(): ProgressState {
  return { lessons: {}, cards: {}, quizzes: [], streakDays: 0, lastActiveDate: '' };
}

function load(): ProgressState {
  if (typeof localStorage === 'undefined') return empty();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressState) : empty();
  } catch {
    return empty();
  }
}

export const progress = atom<ProgressState>(load());

function persist(state: ProgressState): void {
  progress.set(state);
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function markLessonComplete(slug: string, score: number): void {
  const state = progress.get();
  const prev = state.lessons[slug];
  const streak = state.lastActiveDate === today() ? state.streakDays : bumpStreak(state);
  persist({
    ...state,
    streakDays: streak,
    lastActiveDate: today(),
    lessons: {
      ...state.lessons,
      [slug]: {
        slug,
        completed: true,
        score: Math.max(prev?.score ?? 0, score),
        lastSeenAt: new Date().toISOString()
      }
    }
  });
}

function bumpStreak(state: ProgressState): number {
  const last = state.lastActiveDate;
  if (!last) return 1;
  const ms = Date.now() - new Date(last).getTime();
  const days = Math.floor(ms / 86_400_000);
  if (days === 1) return state.streakDays + 1;
  if (days === 0) return state.streakDays || 1;
  return 1;
}

export function recordQuiz(result: QuizResult): void {
  const state = progress.get();
  persist({ ...state, quizzes: [result, ...state.quizzes].slice(0, 50) });
}

export const completedCount = computed(progress, (s) =>
  Object.values(s.lessons).filter((l) => l.completed).length
);

export const averageScore = computed(progress, (s) => {
  const done = Object.values(s.lessons).filter((l) => l.completed);
  if (done.length === 0) return 0;
  return Math.round(done.reduce((acc, l) => acc + l.score, 0) / done.length);
});
