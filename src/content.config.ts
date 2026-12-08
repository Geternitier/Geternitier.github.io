import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categoryKeys, type Category } from './site.config';

export const collections = {
  notes: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.enum(categoryKeys as [Category, ...Category[]]).optional(),
      topic: z.string().trim().min(1).optional(),
      topicSlug: z.string().trim().regex(/^[\p{L}\p{N}]+(?:[-_][\p{L}\p{N}]+)*$/u).optional(),
      order: z.number().int().positive().optional(),
      tags: z.array(z.string().trim().min(1)).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
  }),
};
