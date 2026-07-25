import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const seoSchema = z.object({
  title: z.string().min(10),
  description: z.string().min(50).max(160),
});

const approvalSchema = z.object({
  draft: z.boolean().default(true),
  approved: z.boolean().default(false),
  evidenceLevel: z.enum(["none", "qualitative", "verified"]),
});

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    outcome: z.string(),
    idealFor: z.array(z.string()).min(2),
    deliverables: z.array(z.string()).min(3),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .min(2),
    priority: z.number().int().positive(),
    seo: seoSchema,
    approval: approvalSchema,
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    client: z.string(),
    summary: z.string(),
    result: z.string(),
    seo: seoSchema,
    approval: approvalSchema.extend({
      clientPermission: z.boolean().default(false),
    }),
  }),
});

export const collections = { services, work };
