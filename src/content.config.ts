import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['diagrams']).default('diagrams'),
    phase: z.enum([
      'discovery',
      'system-design',
      'implementation',
      'testing-ops',
      'retrospective',
    ]),
    order: z.number(),
    roles: z.array(z.enum(['SWE', 'PM'])),
    diagramType: z.string(),
    tags: z.array(z.string()).default([]),
    tools: z.array(z.string()).default(['Mermaid']),
    updated: z.coerce.date().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    repo: z.string(),
    title: z.string().optional(),
    summary: z.string().optional(),
    featured: z.boolean().default(false),
    hidden: z.boolean().default(false),
    includeFork: z.boolean().default(false),
    order: z.number().default(100),
    tags: z.array(z.string()).default([]),
    demoUrl: z.string().optional(),
  }),
});

const architecture = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/architecture' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    step: z.string(),
    description: z.string(),
    decisionUnlocked: z.string(),
    order: z.number(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { notes, projects, architecture };
