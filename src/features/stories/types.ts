import { z } from "zod";

export const storySchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.string().min(1),
  readingMinutes: z.number().int().positive(),
  coverImage: z.object({ url: z.string(), alt: z.string() }).nullable(),
  // Plain paragraphs for now; switch to rich text when the CMS is chosen.
  body: z.array(z.string().min(1)).min(1),
  publishedAt: z.iso.datetime(),
});

export type Story = z.infer<typeof storySchema>;
