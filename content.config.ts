import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    stories: defineCollection({
      type: 'page',
      source: 'stories/*.md',
      schema: z.object({
        date: z.string(),
        featured: z.boolean().default(false),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
      }),
      indexes: [{ columns: ['date'] }],
    }),
    updates: defineCollection({
      type: 'page',
      source: 'updates/*.md',
      schema: z.object({
        date: z.string(),
        category: z.enum(['News', 'Event', 'Community', 'Milestone']).default('News'),
      }),
      indexes: [{ columns: ['date'] }],
    }),
  },
})
