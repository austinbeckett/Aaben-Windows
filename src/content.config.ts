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

// Local service-area landing pages at /service-areas/<id>/. Napanee and
// Gananoque were ported from aaben.com; the optional fields came later.
const areas = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/areas" }),
  schema: z.object({
    title: z.string(),
    town: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    /** Replaces the default hero lede. */
    lede: z.string().optional(),
    /** Shown under the showroom address, e.g. "About 75 km west of our showroom". */
    distance: z.string().optional(),
    /** Neighbouring towns (names as in site.serviceArea.towns), shown as links at the foot of the page. */
    nearby: z.array(z.string()).optional(),
    /** Rendered after the body and emitted as FAQPage structured data. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog, areas };
