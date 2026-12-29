export interface Flashcard {
  id: string;
  front: string; // Thai
  back: string;  // romanization + meaning
  phonetic?: string;
  deck: string;
  examples?: string[];
}

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export type CardSchedulingState = {
  id: string;
  interval: number; // days
  ease: number;     // multiplier
  due: number;      // epoch ms
  reps: number;
  lapses: number;
  reviewedAt?: number;
};
