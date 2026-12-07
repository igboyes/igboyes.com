import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    tags: z.array(z.string()).nullish(),
  }),
});

export const collections = { blog };
