import { atom, computed } from 'nanostores';
import type { LessonProgress, CardSchedulingState, QuizResult, ReviewRating } from '../types/index.js';
import { schedule } from '../services/srs.js';
import { emptyProgress, mergeProgress } from '../lib/progress-merge.js';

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

function save(state: ProgressState): void {
  persist(state);
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void syncProgress(), 800);
}

// The visitor's own calendar date, not UTC, so a streak follows their days.
function today(): string {
  return new Intl.DateTimeFormat('en-CA').format(new Date());
}

function daysSince(date: string): number {
  return Math.round((Date.parse(today()) - Date.parse(date)) / 86_400_000);
}

/** The streak as it stands now: a missed day resets it. */
export function currentStreak(state: ProgressState): number {
  return state.lastActiveDate && daysSince(state.lastActiveDate) <= 1 ? state.streakDays : 0;
}

function touched(state: ProgressState): ProgressState {
  return { ...state, streakDays: bumpStreak(state), lastActiveDate: today() };
}

export function rateCard(key: string, rating: ReviewRating): void {
  const state = progress.get();
  save(touched({ ...state, cards: { ...state.cards, [key]: schedule(state.cards[key], rating) } }));
}

export function markLessonComplete(slug: string, score: number): void {
  const state = progress.get();
  const prev = state.lessons[slug];
  save({
    ...touched(state),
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
  const days = daysSince(last);
  if (days === 1) return state.streakDays + 1;
  if (days === 0) return state.streakDays || 1;
  return 1;
}

export function recordQuiz(result: QuizResult): void {
  const state = progress.get();
  save({ ...touched(state), quizzes: [result, ...state.quizzes].slice(0, 50) });
}

export const completedCount = computed(progress, (s) =>
  Object.values(s.lessons).filter((l) => l.completed).length
);

export const averageScore = computed(progress, (s) => {
  const done = Object.values(s.lessons).filter((l) => l.completed);
  if (done.length === 0) return 0;
  return Math.round(done.reduce((acc, l) => acc + l.score, 0) / done.length);
});

// Which account this device's saved progress belongs to.
const OWNER_KEY = 'sawatdi:owner';
let timer: ReturnType<typeof setTimeout> | undefined;

/** Merge this device's progress with the signed-in account. Does nothing when signed out. */
export async function syncProgress(): Promise<void> {
  if (typeof window === 'undefined') return;
  const owner = localStorage.getItem(OWNER_KEY);
  try {
    const response = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ owner, state: progress.get() })
    });
    // The reply is always read, so the request can finish.
    const { userId, state } = (await response.json()) as { userId?: string | null; state: ProgressState };
    if (!response.ok || !userId) return;
    localStorage.setItem(OWNER_KEY, userId);
    // Keep anything done while the request was on its way, unless it was someone else's.
    persist(!owner || owner === userId ? mergeProgress(progress.get(), state) : state);
  } catch {
    // Offline: the data stays on the device and is sent next time.
  }
}

/** On sign out, leave nothing behind for the next person. */
export function forgetProgress(): void {
  if (timer) clearTimeout(timer);
  localStorage.removeItem(OWNER_KEY);
  persist(emptyProgress());
}
