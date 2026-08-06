export type QuizQuestionKind = 'multiple-choice' | 'true-false' | 'type-answer';

export interface QuizQuestion {
  id: string;
  kind: QuizQuestionKind;
  prompt: string;
  promptThai?: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

export interface Quiz {
  slug: string;
  title: string;
  questions: QuizQuestion[];
}

export type QuizResult = {
  slug: string;
  correct: number;
  total: number;
  takenAt: string;
};
