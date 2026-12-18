import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    causes: defineCollection({
      type: 'page',
      source: 'causes/*.md',
      schema: z.object({
        date: z.string(),
        featured: z.boolean().default(false),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        gallery: z.array(z.object({
          src: z.string().startsWith('/images/'),
          thumbnail: z.string().startsWith('/images/').optional(),
          alt: z.string().trim().min(1),
          caption: z.string().optional(),
          credit: z.string().optional(),
        })).optional(),
        personalNote: z.object({
          title: z.string().trim().min(1),
          text: z.string().trim().min(1),
          signature: z.string().trim().min(1),
        }).optional(),
        atAGlance: z.array(z.object({
          value: z.string().trim().min(1),
          label: z.string().trim().min(1),
        })).optional(),
        galleryCredit: z.string().optional(),
        location: z.string().optional(),
        headline: z.string().trim().min(1).optional(),
        initiativeName: z.string().optional(),
        fundraisingFocus: z.string().optional(),
        donationUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        supportUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        volunteerUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        volunteerRoles: z.array(z.object({
          title: z.string().trim().min(1),
          description: z.string().trim().min(1),
        })).optional(),
        volunteerCommitment: z.string().optional(),
        risingSun: z.boolean().default(false),
        facebookUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        linkedinUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        threadsUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        instagramUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        whatsappUrl: z.string().url().regex(/^https?:\/\//i).optional(),
        encodedContactEmail: z.string().base64().optional(),
        lastConfirmed: z.string().optional(),
        reportUrl: z.string().url().regex(/^https?:\/\//i).optional(),
      }),
      indexes: [{ columns: ['date'] }],
    }),
    updates: defineCollection({
      type: 'page',
      source: 'updates/*.md',
      schema: z.object({
        date: z.string(),
        category: z.enum(['News', 'Event', 'Community', 'Milestone']).default('News'),
        causeSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        location: z.string().optional(),
      }),
      indexes: [{ columns: ['date'] }],
    }),
  },
})
