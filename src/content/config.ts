import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Jason Northcutt'),
    category: z.string().default('McKinney Living'),
    // Optional FAQ block per post → emits FAQPage schema for AEO.
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
