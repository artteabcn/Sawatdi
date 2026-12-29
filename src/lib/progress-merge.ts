import type { ProgressState } from './validations/progress.js';

export function emptyProgress(): ProgressState {
  return { lessons: {}, cards: {}, quizzes: [], streakDays: 0, lastActiveDate: '' };
}

/** Combine two devices' progress without losing work done on either. */
export function mergeProgress(a: ProgressState, b: ProgressState): ProgressState {
  const lessons = { ...a.lessons };
  for (const [key, next] of Object.entries(b.lessons)) {
    const prev = lessons[key];
    lessons[key] = prev
      ? {
          slug: next.slug,
          completed: prev.completed || next.completed,
          score: Math.max(prev.score, next.score),
          lastSeenAt: prev.lastSeenAt > next.lastSeenAt ? prev.lastSeenAt : next.lastSeenAt
        }
      : next;
  }

  // For a card, the most recent rating wins.
  const cards = { ...a.cards };
  for (const [key, next] of Object.entries(b.cards)) {
    const prev = cards[key];
    if (!prev || (next.reviewedAt ?? 0) >= (prev.reviewedAt ?? 0)) cards[key] = next;
  }

  const quizzes = [...new Map([...a.quizzes, ...b.quizzes].map((q) => [`${q.slug}|${q.takenAt}`, q])).values()]
    .sort((x, y) => y.takenAt.localeCompare(x.takenAt))
    .slice(0, 50);

  const later = a.lastActiveDate === b.lastActiveDate ? (a.streakDays >= b.streakDays ? a : b) : a.lastActiveDate > b.lastActiveDate ? a : b;

  return { lessons, cards, quizzes, streakDays: later.streakDays, lastActiveDate: later.lastActiveDate };
}
