import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Google Maps', 'Website', 'Biaya dan memilih jasa', 'WhatsApp']),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    author: z.string(),
    reviewed: z.boolean().default(false),
    summary: z.string(),
    sections: z.array(
      z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()).default([]),
        items: z.array(z.string()).default([]),
      }),
    ),
    ctaLabel: z.string(),
    ctaHref: z.string(),
  }),
});

export const collections = { blog };
