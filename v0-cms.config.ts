import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

export const BLOG_CATEGORY_SLUGS = [
  "beyond-the-eap",
  "burnout-and-retention",
  "after-an-incident",
  "secondary-trauma",
  "still-wired",
  "inside-recess",
] as const

export const SECTOR_TAGS = [
  "All sectors",
  "Hospitals and nursing",
  "Schools",
  "Public safety",
  "Child welfare and social work",
  "Behavioral health",
  "UK residential care",
] as const

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: "Blog",
      schema: defaultSchema.extend({
        updated: fields.date().optional(),
        category: z.enum(BLOG_CATEGORY_SLUGS),
        sectors: z.array(z.enum(SECTOR_TAGS)).default(["All sectors"]),
        author: fields.reference("authors"),
        reviewer: fields.reference("authors").optional(),
        imageAlt: z.string().optional(),
        seoTitle: z.string().optional(),
        keyword: z.string().optional(),
        audience: z.string().optional(),
        answer: fields.textarea(),
        readingTime: z.number().int().positive().optional(),
        cta: z.enum(["strategy-call", "champions"]).default("strategy-call"),
        featured: z.boolean().default(false),
        faqs: z
          .array(z.object({ question: z.string().min(1), answer: fields.textarea() }))
          .default([]),
        sources: z
          .array(z.object({ label: z.string().min(1), url: fields.url() }))
          .default([]),
      }),
    }),
    authors: defineCollection({
      label: "Authors",
      body: false,
      titleField: "name",
      schema: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        avatar: fields.image().optional(),
        bio: fields.textarea().optional(),
        linkedin: fields.url().optional(),
      }),
    }),
  },
})
