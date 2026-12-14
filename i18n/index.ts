import nl from './nl';
import en from './en';
import tr from './tr';
import { LANGS, DEFAULT_LANG, type Lang, type SiteCopy, type ServiceId, type SectorId } from './types';

export * from './types';

export const copy: Record<Lang, SiteCopy> = { nl, en, tr };

export function t(lang: Lang): SiteCopy {
  return copy[lang];
}

export function isLang(value: string | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/** Prefix voor een taal: '' voor Nederlands, '/en' en '/tr' voor de andere talen. */
export function prefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : `/${lang}`;
}

export type PageKey =
  | { type: 'home' }
  | { type: 'services' }
  | { type: 'service'; id: ServiceId }
  | { type: 'sectors' }
  | { type: 'sector'; id: SectorId }
  | { type: 'knowledge' }
  | { type: 'tools' }
  | { type: 'about' }
  | { type: 'digital' }
  | { type: 'contact' }
  | { type: 'privacy' }
  | { type: 'terms' }
  | { type: 'disclaimer' };

/** Bouwt het pad (met voorloop-slash, zonder afsluitende slash) voor een vaste pagina in een taal. */
export function pathFor(lang: Lang, page: PageKey): string {
  const c = copy[lang];
  const s = c.segments;
  const p = prefix(lang);
  switch (page.type) {
    case 'home':
      return p || '/';
    case 'services':
      return `${p}/${s.services}`;
    case 'service': {
      const svc = c.services.list.find((x) => x.id === page.id)!;
      return `${p}/${s.services}/${svc.slug}`;
    }
    case 'sectors':
      return `${p}/${s.sectors}`;
    case 'sector': {
      const sec = c.sectors.list.find((x) => x.id === page.id)!;
      return `${p}/${s.sectors}/${sec.slug}`;
    }
    case 'knowledge':
      return `${p}/${s.knowledge}`;
    case 'tools':
      return `${p}/${s.tools}`;
    case 'about':
      return `${p}/${s.about}`;
    case 'digital':
      return `${p}/${s.digital}`;
    case 'contact':
      return `${p}/${s.contact}`;
    case 'privacy':
      return `${p}/${s.privacy}`;
    case 'terms':
      return `${p}/${s.terms}`;
    case 'disclaimer':
      return `${p}/${s.disclaimer}`;
  }
}

/** Alle vaste pagina's, voor het genereren van routes. */
export function allPageKeys(): PageKey[] {
  return [
    { type: 'home' },
    { type: 'services' },
    ...nl.services.list.map((s) => ({ type: 'service', id: s.id }) as PageKey),
    { type: 'sectors' },
    ...nl.sectors.list.map((s) => ({ type: 'sector', id: s.id }) as PageKey),
    { type: 'knowledge' },
    { type: 'tools' },
    { type: 'about' },
    { type: 'digital' },
    { type: 'contact' },
    { type: 'privacy' },
    { type: 'terms' },
    { type: 'disclaimer' },
  ];
}

/** Het pad naar een kennisbankartikel in de taal van het artikel. */
export function articlePath(lang: Lang, slug: string): string {
  return `${prefix(lang)}/${copy[lang].segments.knowledge}/${slug}`;
}

export function formatDate(lang: Lang, date: Date): string {
  return new Intl.DateTimeFormat(copy[lang].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' }).format(date);
}

export { LANGS, DEFAULT_LANG };
