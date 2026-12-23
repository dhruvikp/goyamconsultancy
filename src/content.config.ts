// "Lab" = products and AI builds. Add one Markdown file per project in src/content/lab/.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const lab = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/lab" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    status: z.enum(["Live", "Live pilot", "Pilot open", "In development", "Coming soon"]),
    stack: z.array(z.string()).default([]),
    order: z.number().default(100),       // lower shows first on the homepage
    featured: z.boolean().default(false), // featured = big lime card
    cta: z.string().optional(),           // button label, e.g. "Join early access"
    link: z.string().optional(),          // product has its own pages: card links here, no /lab/ page is made
    date: z.coerce.date(),
  }),
});

export const collections = { lab };
