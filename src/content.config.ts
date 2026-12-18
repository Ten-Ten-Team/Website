import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Bild: src fehlt = Platzhalter (Assets sind noch nicht final).
const bild = z.object({
  src: z.string().optional(),
  alt: z.string(),
  format: z.enum(['quer', 'hoch', 'quadrat']).default('quer'),
});

// Zwei Projekttypen:
// - case-study: längeres Projekt mit Fließtext, Headline erscheint auf der Projektseite (Layout D/D2).
//   Nur Case Studies können in die Top Ten (Auswahl in src/content/top-ten.json).
// - projekt: einfaches Projekt (Layout A/B/C). Headline wird nur in der Tabelle gezeigt.
const LAYOUTS = { 'case-study': ['D', 'D2'], projekt: ['A', 'B', 'C'] } as const;

const projekte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projekte' }),
  schema: z.object({
    typ: z.enum(['case-study', 'projekt']),
    headline: z.string(), // Pflicht für beide Typen (Tabelle)
    titel: z.string(),
    auftraggeber: z.string(),
    arbeitsfeld: z.string(),
    jahr: z.number().int(),
    layout: z.enum(['A', 'B', 'C', 'D', 'D2']),
    titelbild: bild,
    bilder: z.array(bild).default([]),
    credits: z.array(z.object({ rolle: z.string(), name: z.string() })).default([]),
  }).refine((d) => (LAYOUTS[d.typ] as readonly string[]).includes(d.layout), {
    message: 'Layout passt nicht zum Typ: case-study → D/D2, projekt → A/B/C',
    path: ['layout'],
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
