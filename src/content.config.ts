import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Blog posts ported from aaben.com. `category` is the original URL prefix,
// so each post keeps its old address: /<category>/<slug>/.
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.enum(["before-you-buy", "energy-savings", "home-improvements", "health-and-safety", "news-and-promotions"]),
      image: image().optional(),
    }),
});

// Local service-area landing pages ported from aaben.com/service-areas/.
const areas = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/areas" }),
  schema: z.object({
    title: z.string(),
    town: z.string(),
    seoTitle: z.string(),
    description: z.string(),
  }),
});

export const collections = { blog, areas };
