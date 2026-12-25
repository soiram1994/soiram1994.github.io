import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One file per language: posts/el/<slug>.md and posts/en/<slug>.md. Same slug = translations.
const posts = defineCollection({
  loader: glob({ base: process.env.POSTS_DIR ?? "./src/content/posts", pattern: "{el,en}/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { posts };
