import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_IDS, SECTOR_IDS, SERVICE_IDS } from './i18n/types';

/**
 * Lokale kennisbankartikelen. Bestandspad = <taal>/<slug>.md.
 * Zodra Storyblok is gekoppeld (STORYBLOK_TOKEN), komen de artikelen uit Storyblok; deze map
 * blijft dan als reserve en als bron voor de eerste import.
 */
const kennisbank = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/kennisbank' }),
  schema: z.object({
    title: z.string(),
    /** Zoekmachinetitel (zonder " | Prudens"); leeg = titel. */
    seoTitle: z.string().optional(),
    /** Metabeschrijving (max. ca. 155 tekens); leeg = description. */
    seoDescription: z.string().optional(),
    /** Zelfde sleutel in NL/EN/TR koppelt vertalingen (hreflang). */
    translationKey: z.string().optional(),
    /** Handmatig gekozen gerelateerde artikelen (slugs); aangevuld met automatische suggesties. */
    related: z.array(z.string()).default([]),
    /** Afvinkbare, afdrukbare checklist onderaan het artikel (optioneel). */
    checklistTitle: z.string().optional(),
    checklist: z.array(z.string()).default([]),
    /** Bronnen met links, onderaan het artikel. */
    sources: z.array(z.object({ publisher: z.string().optional(), title: z.string(), url: z.url().optional() })).default([]),
    /** Gerelateerde categorieën (weergave onderaan). */
    relatedCategories: z.array(z.string()).default([]),
    /** Onderwerpen (tags), getoond onderaan en gebruikt voor zoekmachines. */
    topics: z.array(z.string()).default([]),
    /** Ondertitel onder de kop (cursief). */
    subtitle: z.string().optional(),
    description: z.string(),
    /** "In het kort": kernpunten, getoond als lichtgroen blok direct onder de introductie. */
    summary: z.array(z.string()).default([]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(CATEGORY_IDS),
    services: z.array(z.enum(SERVICE_IDS)).default([]),
    sectors: z.array(z.enum(SECTOR_IDS)).default([]),
    /** Weergavenaam van de categorie onderaan het artikel, bv. "Btw | Internationale fiscaliteit". */
    categoryLabel: z.string().optional(),
    author: z.string().default('Prudens'),
    /** Eigen disclaimer; zonder dit veld de standaarddisclaimer. */
    disclaimer: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { kennisbank };
