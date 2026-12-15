import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    url: z.url().optional(),
    image: z.string().optional(),
    // Defaults to "<title> logo"; set it for images that aren't logos.
    imageAlt: z.string().optional(),
    // Tile behind the image: "dark" for light-coloured logos on transparent backgrounds.
    imageTone: z.enum(["light", "dark"]).default("light"),
    featured: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

export const collections = { projects };
