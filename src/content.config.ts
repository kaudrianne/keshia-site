import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),                       // one sentence for cards
    kind: z.enum(['work', 'school', 'personal']),
    status: z.enum(['shipped', 'building', 'paused']).default('shipped'),
    year: z.string(),
    tools: z.array(z.string()).default([]),
    featured: z.boolean().default(false),     // shows on the home page
    order: z.number().default(99),            // lower = earlier
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    cover: image().optional(),                 // card + banner image (16:9 works best)
    tags: z.array(z.string()).default([]),     // filter chips on /projects: Analytics, UX & Product, AI, Strategy
    // "At a glance" panel at the top of a case study: role, team, decision it informed, etc.
    glance: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
    interactive: z.string().optional(),        // path to a full-screen interactive, e.g. /widgets/la28/
  }),
});

// Street photos: add the image to src/content/photos/ and one entry to photos.json
const photos = defineCollection({
  loader: file('./src/content/photos/photos.json'),
  schema: ({ image }) =>
    z.object({
      image: image(),
      caption: z.string(),
      place: z.string().optional(),
      year: z.string().optional(),
    }),
});

// Espresso log: add one entry per shot to the END of brews.json (oldest first).
// Give each a new id ("09", "10", …). Only dose_g, yield_g and roastery are required.
const brews = defineCollection({
  loader: file('./src/content/brews.json'),
  schema: z.object({
    date: z.string().optional(),          // YYYY-MM-DD
    roastery: z.string(),
    beans: z.string().optional(),
    grinder: z.string().optional(),
    clicks: z.number().optional(),        // grind setting
    dose_g: z.number(),                   // ground coffee in
    yield_g: z.number(),                  // espresso out
    preinfusion_s: z.number().optional(),
    shot_s: z.number().optional(),        // total pull time
    note: z.string().optional(),
  }),
});

// Trip itineraries: one Markdown file per trip in src/content/trips/. Copy hallstatt.md to start a new one.
const trips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trips' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    place: z.string(),                          // e.g. "Hallstatt, Austria"
    who: z.string().optional(),                 // e.g. "Family trip, Dec 2026"
    when: z.string().optional(),                // free text: "Dec 2026" or "Day trip from Salzburg"
    emoji: z.string().default('🧭'),
    draft: z.boolean().default(false),          // shows a "starter plan" banner
    order: z.number().default(99),
    days: z.array(z.object({
      label: z.string(),                        // "Day 1" or "The plan"
      title: z.string().optional(),
      stops: z.array(z.object({
        time: z.string().optional(),            // "Morning", "10:30"
        name: z.string(),
        note: z.string().optional(),
        map: z.string().optional(),             // search text for the map link (defaults to name + place)
        tag: z.enum(['see', 'eat', 'move', 'rest']).default('see'),
      })),
    })),
    tips: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, photos, brews, trips };
