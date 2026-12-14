// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
/** Artikel-URL's in de drie talen (de overzichtspagina's zelf vallen hier niet onder). */
const ARTICLE_URL = /^\/(kennisbank|en\/knowledge|tr\/bilgi-bankasi)\/[^/]+\/?$/;
const isPreview = env.STORYBLOK_PREVIEW === 'true';

/**
 * Op de preview-omgeving (Storyblok Visual Editor) renderen alle pagina's op aanvraag,
 * zodat conceptversies direct zichtbaar zijn. De productiesite blijft volledig statisch.
 * @returns {import('astro').AstroIntegration}
 */
function storyblokPreviewMode() {
  return {
    name: 'prudens:storyblok-preview',
    hooks: {
      'astro:route:setup': ({ route }) => {
        if (isPreview) route.prerender = false;
      },
    },
  };
}

export default defineConfig({
  site: 'https://www.prudens.nl',
  trailingSlash: 'ignore',
  // Oude URL's blijven werken na het hernoemen van diensten.
  redirects: {
    '/rekenhulpen': '/tools',
    '/hulpmiddelen': '/tools',
    '/hulpmiddelen/eenmanszaak-of-bv': '/tools/eenmanszaak-of-bv',
    '/hulpmiddelen/werkgeverslasten': '/tools/werkgeverslasten',
    '/hulpmiddelen/consolidatieplicht-groottecriteria': '/tools/consolidatieplicht-groottecriteria',
    '/hulpmiddelen/interne-voorraadwinst': '/tools/interne-voorraadwinst',
    '/hulpmiddelen/dividend-en-vermogen-holding': '/tools/dividend-en-vermogen-holding',
    '/hulpmiddelen/bedrijfsverkoop-prive-of-holding': '/tools/bedrijfsverkoop-prive-of-holding',
    '/hulpmiddelen/fiscale-eenheid-vennootschapsbelasting': '/tools/fiscale-eenheid-vennootschapsbelasting',
    '/hulpmiddelen/openbaarmaking-per-grootteklasse': '/tools/openbaarmaking-per-grootteklasse',
    '/hulpmiddelen/grootteklasse-rechtspersoon': '/tools/grootteklasse-rechtspersoon',
    '/hulpmiddelen/termijnen-jaarrekening': '/tools/termijnen-jaarrekening',
    '/hulpmiddelen/financiele-kengetallen': '/tools/financiele-kengetallen',
    '/hulpmiddelen/tonnagecalculator': '/tools/tonnagecalculator',
    '/hulpmiddelen/tonnageregime-of-vennootschapsbelasting': '/tools/tonnageregime-of-vennootschapsbelasting',
    '/hulpmiddelen/asset-split-en-crew-split': '/tools/asset-split-en-crew-split',
    '/en/calculators': '/en/tools',
    '/tr/hesaplama-araclari': '/tr/araclar',
    '/diensten/belastingen': '/diensten/fiscaliteit',
    '/kennisbank/btw-online-verkoop-eu-oss-ioss': '/kennisbank/btw-e-commerce-afstandsverkopen-oss-ioss',
    '/kennisbank/eerste-werknemer-salarisadministratie': '/kennisbank/werkgeverschap-in-nederland',
    '/kennisbank/btw-diensten-buitenlandse-zakelijke-klanten': '/kennisbank/btw-dienstverlening-buitenlandse-ondernemingen',
    '/diensten/oprichting-bv': '/diensten/bv-oprichting-fusies-overnames',
    '/en/services/setting-up-a-bv': '/en/services/incorporation-mergers-acquisitions',
    '/tr/hizmetler/bv-kurulusu': '/tr/hizmetler/bv-kurulusu-birlesme-devralma',
  },
  adapter: vercel({ webAnalytics: { enabled: false } }),
  integrations: [
    storyblokPreviewMode(),
    // hreflang-koppelingen tussen de talen staan in de <head> van elke pagina (zie BaseLayout).
    // Vaste pagina's via @astrojs/sitemap; artikelen staan in een eigen sitemap met lastmod en hreflang
    // (src/pages/sitemap-kennisbank.xml.ts), zodat ook Storyblok-artikelen de juiste datum krijgen.
    sitemap({
      filter: (page) => !page.includes('/api/') && !ARTICLE_URL.test(new URL(page).pathname),
      customSitemaps: ['https://www.prudens.nl/sitemap-kennisbank.xml'],
    }),
  ],
  server: isPreview ? { headers: { 'Content-Security-Policy': "frame-ancestors 'self' https://app.storyblok.com" } } : {},
});
