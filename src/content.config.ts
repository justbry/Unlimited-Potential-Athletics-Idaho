import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const imageField = z.string().startsWith('/');

const programs = defineCollection({
  loader: glob({ base: './src/content/programs', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    image: imageField,
    imageAlt: z.string(),
    audience: z.string(),
    location: z.string(),
    scheduleNote: z.string(),
    accessibilityNotes: z.string(),
    order: z.number(),
  }),
});

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    image: imageField,
    imageAlt: z.string(),
    ctaLabel: z.string(),
    ctaLink: z.string(),
    published: z.boolean(),
  }),
});

const partners = defineCollection({
  loader: glob({ base: './src/content/partners', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    logo: imageField.optional(),
    website: z.string().url().optional(),
    summary: z.string(),
    sponsorLevel: z.string(),
    order: z.number(),
  }),
});

const siteSettings = defineCollection({
  loader: glob({ base: './src/content/siteSettings', pattern: '**/*.json' }),
  schema: z.object({
    organizationName: z.string(),
    mission: z.string(),
    phone: z.string(),
    secondaryPhone: z.string().optional(),
    email: z.string().email(),
    donateUrl: z.string(),
    primaryCtaLabel: z.string(),
    primaryCtaLink: z.string(),
    secondaryCtaLabel: z.string(),
    secondaryCtaLink: z.string(),
    socialLinks: z.array(
      z.object({
        label: z.string(),
        url: z.string(),
      }),
    ),
  }),
});

const volunteer = defineCollection({
  loader: glob({ base: './src/content/volunteer', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    roles: z.array(z.string()),
    requirements: z.array(z.string()),
    contactCtaLabel: z.string(),
    contactCtaLink: z.string(),
  }),
});

export const collections = {
  programs,
  events,
  partners,
  siteSettings,
  volunteer,
};
