import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every file in src/content/agents/ becomes a card in the "Our Team" section.
// Files starting with an underscore (such as _template.md) are skipped.
const agents = defineCollection({
  loader: glob({ base: "./src/content/agents", pattern: "[^_]*.md" }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      photo: image(),
      order: z.number(),
      summary: z.string().min(1),
    }),
});

export const collections = { agents };
