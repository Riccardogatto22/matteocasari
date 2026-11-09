import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    cover: z.string(),
    category: z.string().default("Blog"),
    // video-articolo: file in public/video/, durata leggibile e ISO 8601 (per lo schema VideoObject)
    video: z.object({ file: z.string(), durata: z.string(), iso: z.string() }).optional(),
    // collegamenti a servizi, guide e progetti dello studio, mostrati a fianco dell'articolo
    correlati: z.array(z.object({ t: z.string(), href: z.string() })).optional(),
  }),
});

export const collections = { blog };
