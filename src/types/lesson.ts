export interface Lesson {
  slug: string;
  title: string;
  level: LessonLevel;
  unit: string;
  description: string;
  duration: number; // minutes
  objectives: string[];
  tags: string[];
  body?: string; // MDX/Markdown body rendered to HTML
  order: number;
  publishedAt: string;
}

export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export type LessonProgress = {
  slug: string;
  completed: boolean;
  score: number; // 0..100
  lastSeenAt: string;
};

export const levelOrder: Record<LessonLevel, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2
};
