import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stack: z.array(z.string()),
    category: z.string().default('FiveM'),
    image: z.string().optional(),
    tebex: z.string().url().optional(),
    demo: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99)
  })
});

export const collections = { projects };
