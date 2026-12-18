import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Bild: src fehlt = Platzhalter (Assets sind noch nicht final).
const bild = z.object({
  src: z.string().optional(),
  alt: z.string(),
  format: z.enum(['quer', 'hoch', 'quadrat']).default('quer'),
});

const projekte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projekte' }),
  schema: z.object({
    headline: z.string(),
    titel: z.string(),
    auftraggeber: z.string(),
    arbeitsfeld: z.string(),
    jahr: z.number().int(),
    rang: z.number().int().min(1).max(10).optional(), // 1–10 = Top Ten
    layout: z.enum(['A', 'B', 'C', 'D', 'D2']),
    titelbild: bild,
    bilder: z.array(bild).default([]),
    credits: z.array(z.object({ rolle: z.string(), name: z.string() })).default([]),
  }),
});

const studio = defineCollection({
  loader: file('./src/content/studio.json'),
  schema: z.object({
    adresse: z.array(z.string()),
    email: z.string(),
    telefon: z.string(),
    team: z.array(z.string()),
    text: z.array(z.string()),
    auftraggeber: z.array(z.string()),
    newsletter: z.string(),
    impressum: z.string(),
  }),
});

export const collections = { projekte, studio };
