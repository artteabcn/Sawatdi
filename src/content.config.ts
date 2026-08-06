import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    unit: z.string(),
    description: z.string(),
    duration: z.number(),
    objectives: z.array(z.string()),
    tags: z.array(z.string()),
    order: z.number(),
    publishedAt: z.coerce.date()
  })
});

const flashcards = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/flashcards' }),
  schema: z.object({
    deck: z.string(),
    cards: z.array(
      z.object({
        id: z.string(),
        front: z.string(),
        back: z.string(),
        phonetic: z.string().optional(),
        deck: z.string(),
        examples: z.array(z.string()).optional()
      })
    )
  })
});

const quizzes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/quizzes' }),
  schema: z.object({
    title: z.string(),
    questions: z.array(
      z.object({
        id: z.string(),
        kind: z.enum(['multiple-choice', 'true-false', 'type-answer']),
        prompt: z.string(),
        promptThai: z.string().optional(),
        options: z.array(z.string()).optional(),
        answer: z.string(),
        explanation: z.string().optional()
      })
    )
  })
});

export const collections = { lessons, flashcards, quizzes };
