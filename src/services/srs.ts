import type { ReviewRating, CardSchedulingState } from '../types/index.js';

// SM-2 spaced-repetition algorithm (lightweight, deterministic).
export function schedule(
  prev: CardSchedulingState | undefined,
  rating: ReviewRating
): CardSchedulingState {
  const now = Date.now();
  const base: CardSchedulingState = prev ?? {
    id: '',
    interval: 0,
    ease: 2.5,
    due: now,
    reps: 0,
    lapses: 0
  };

  if (rating === 'again') {
    return {
      ...base,
      reviewedAt: now,
      interval: 0,
      ease: Math.max(1.3, base.ease - 0.2),
      due: now + 60_000, // 1 minute
      reps: 0,
      lapses: base.lapses + 1
    };
  }

  const factor: Record<Exclude<ReviewRating, 'again'>, number> = { hard: 1.2, good: 1, easy: 1.3 };
  const newEase = Math.max(1.3, base.ease + (0.15 * (factor[rating] - 1)));
  const nextInterval =
    base.reps === 0 ? 1 : base.reps === 1 ? 6 : Math.round(base.interval * newEase);
  return {
    ...base,
    reviewedAt: now,
    interval: nextInterval,
    ease: newEase,
    due: now + nextInterval * 86_400_000,
    reps: base.reps + 1
  };
}

export function isDue(state: CardSchedulingState | undefined, now = Date.now()): boolean {
  if (!state) return true;
  return state.due <= now;
}
