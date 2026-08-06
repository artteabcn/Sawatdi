import type { LessonProgress, CardSchedulingState, QuizResult } from './index.js';

export interface UserProgressState {
  lessons: Record<string, LessonProgress>;
  cards: Record<string, CardSchedulingState>;
  quizzes: QuizResult[];
  streakDays: number;
  lastActiveDate: string;
  theme: 'light' | 'dark' | 'system';
}
