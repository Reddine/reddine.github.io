// Import utilities from `astro:content`
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Define a `loader` and `schema` for each collection
// Files starting with `_` are drafts and are not loaded
const postsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    author: z.string(),
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    tags: z.array(z.string()),
  }),
});

// Define projects collection based on actual content
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    launchYear: z.number(),
    discontinued: z.boolean(),
    description: z.string(),
    url: z.string().nullable().optional(),
    demoUrl: z.string().nullable().optional(),
    sourceUrl: z.string().nullable().optional(),
    articleUrl: z.string().nullable().optional(),
    archiveUrl: z.string().nullable().optional(),
  }),
});

// Publications are not a collection: src/pages/publications/index.astro
// reads src/content/publications/publications.bib directly with citation-js.

// Export collections object with all collections
export const collections = {
  posts: postsCollection,
  projects: projectsCollection,
};
