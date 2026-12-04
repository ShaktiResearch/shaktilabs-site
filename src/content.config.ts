import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const date = z.iso.date();
const url = z.url({ protocol: /^https$/ });
const shared = z.object({ title: z.string(), summary: z.string(), area: z.string(), repo: url.optional() });

const papers = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/papers' }),
  schema: z.discriminatedUnion('kind', [
    shared.extend({ kind: z.literal('preprint'), authors: z.array(z.string()).min(1), date,
      archive: z.enum(['arXiv', 'Zenodo']), identifier: z.string(), doi: z.string(), record: url, pdf: url, tags: z.array(z.string()) }),
    shared.extend({ kind: z.literal('in-progress'), status: z.string(), date: date.optional(), order: z.number() }),
  ]),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: shared.extend({ order: z.number(), website: url.optional() }),
});

export const collections = { papers, projects };
