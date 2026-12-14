export const LANGS = ['nl', 'en', 'tr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'nl';

export const SERVICE_IDS = [
  'boekhouding',
  'accountancy',
  'belastingen',
  'salarisadministratie',
  'oprichten',
  'internationaal',
] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const SECTOR_IDS = [
  'b2b',
  'ecommerce',
  'scheepvaart',
  'online',
  'software',
  'import-export',
  'logistiek',
  'holdings',
  'media',
] as const;
export type SectorId = (typeof SECTOR_IDS)[number];

export const CATEGORY_IDS = [
  'administratie',
  'jaarrekening',
  'fiscaliteit',
  'btw',
  'structuren',
  'fusies',
  'personeel',
  'internationaal',
  'scheepvaart',
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/** Doel van een slide: een pagina, een dienst of het Dutch Expert Payroll-blok. */
export type SlideTarget = 'services' | 'knowledge' | 'about' | 'partner' | 'digital' | ServiceId;

export interface HomeSlide {
  /** Sleutel in `images` uit src/config/site.ts. */
  image: string;
  title: string;
  text?: string;
  link: string;
  target: SlideTarget;
}

export interface Service {
  id: ServiceId;
  slug: string;
  title: string;
  /** Eén regel voor tegels en de footer. */
  short: string;
  headline: string;
  /** Optionele tweede regel onder de kop. */
  subheadline?: string;
  /** Optionele slotzin boven de contactband onderaan. */
  closing?: string;
  /** Optionele eigen kop boven de lijst (anders services.includesTitle). */
  includesTitle?: string;
  intro: string;
  includes: string[];
  /** Optionele verdiepende secties onder de opsomming. */
  sections?: {
    title: string;
    paragraphs: string[];
    list?: string[];
    after?: string[];
    /** Anker-id, zodat de hoofdonderdelen bovenaan ernaar kunnen verwijzen. */
    anchor?: string;
    /** Visueel uitgelicht blok, optioneel met foto (sleutel uit `images`). */
    featured?: boolean;
    image?: string;
    /** Tussenkoppen binnen een onderdeel. */
    subsections?: { title: string; paragraphs: string[]; list?: string[]; after?: string[] }[];
  }[];
  /** Eigen werkwijze-balk voor deze dienst (kop + stappen); zonder deze de algemene werkwijze. */
  approach?: { title: string; steps: { title: string; text: string }[] };
  /** Optionele genummerde hoofdonderdelen bovenaan, met verwijzing naar een sectie-anker. */
  pillarsTitle?: string;
  pillars?: { title: string; text: string; target: string }[];
  /** Optioneel donkergroen vlak met vier kaders, geplaatst vóór de sectie met anker `before`. */
  band?: { kicker: string; title: string; intro: string; items: { title: string; text: string }[]; note?: string; before: string };
  /** Optionele verticale tijdlijn met genummerde stappen. */
  steps?: { title: string; items: { title: string; text: string }[] };
  /** Optionele langere paginanaam (bovenregel en paginatitel) naast de korte dienstnaam. */
  pageTitle?: string;
  /** Optionele eigen tekst voor het contactkader rechts. */
  contactTitle?: string;
  contactText?: string;
}

export interface Sector {
  id: SectorId;
  slug: string;
  name: string;
  /** Korte tekst op de tegel van de overzichtspagina. */
  tile: string;
  headline: string;
  intro: string[];
  challenges: string[];
  whatWeDo: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface LegalPage {
  title: string;
  lead: string;
  /** Markdown */
  body: string;
}

export interface SiteCopy {
  lang: Lang;
  /** BCP 47-taalcode voor datums en hreflang. */
  locale: string;
  languageName: string;
  meta: { siteName: string; description: string };
  /** URL-segmenten per taal (zonder taalprefix). */
  segments: {
    services: string;
    sectors: string;
    knowledge: string;
    tools: string;
    about: string;
    digital: string;
    contact: string;
    privacy: string;
    terms: string;
    disclaimer: string;
  };
  nav: {
    services: string;
    sectors: string;
    knowledge: string;
    tools: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
    skip: string;
    mainMenu: string;
    language: string;
    home: string;
  };
  cta: {
    contact: string;
    toKnowledge: string;
    allArticles: string;
    readMore: string;
    backToKnowledge: string;
    allServices: string;
    allSectors: string;
  };
  home: {
    eyebrow: string;
    /** Korte, rustige regel onder de kopregel (geen wervende tekst). */
    intro: string;
    insightsTitle: string;
    insightsLead: string;
    expertiseTitle: string;
    expertiseLead: string;
    title: string;
    lead: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesLead: string;
    sectorsTitle: string;
    sectorsLead: string;
    whyTitle: string;
    /** Beeldslider bovenaan de homepage: alleen slogans, met een link om verder te lezen. */
    slides: HomeSlide[];
    slider: { label: string; prev: string; next: string; pause: string; play: string; slideOf: string };
    topicsTitle: string;
    topicsLead: string;
    topics: Record<CategoryId, string>;
    /** Optioneel uitgelicht blok direct onder de opening (gebruikt in de Turkse versie). */
    focus?: {
      title: string;
      text: string;
      points: { title: string; text: string }[];
      links: { label: string; service: ServiceId }[];
    };
    nameTitle: string;
    nameText: string;
    knowledgeTitle: string;
    knowledgeLead: string;
    contactEyebrow: string;
    contactTitle: string;
    contactLead: string;
  };
  values: Step[];
  services: {
    title: string;
    lead: string;
    intro: string;
    includesTitle: string;
    relatedTitle: string;
    list: Service[];
  };
  approach: { title: string; steps: Step[] };
  sectors: {
    title: string;
    headline: string;
    intro: string;
    notListed: string;
    challengesTitle: string;
    whatWeDoTitle: string;
    relatedTitle: string;
    list: Sector[];
  };
  about: {
    title: string;
    headline: string;
    intro: string[];
    /** Los typografisch element, bijv. "Sinds 2009". */
    since: string;
    history: {
      title: string;
      before: string[];
      degreesLabel: string;
      degrees: { degree: string; abbr: string; field: string; faculty: string; university: string }[];
      after: string[];
    };
    vision: { title: string; paragraphs: string[] };
    name: { title: string; paragraphs: string[] };
    personal: { title: string; paragraphs: string[] };
    international: { title: string; paragraphs: string[] };
    digital: { title: string; paragraphs: string[] };
    values: { title: string; items: Step[] };
    closing: { title: string; lines: string[]; since: string };
  };
  contact: {
    title: string;
    headline: string;
    lead: string;
    detailsTitle: string;
    languages: string;
    /** Eén zin over online overleg en digitale werkwijze. */
    remote: string;
    form: {
      name: string;
      company: string;
      email: string;
      phone: string;
      optional: string;
      sector: string;
      sectorPlaceholder: string;
      sectorOther: string;
      message: string;
      privacy: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  knowledge: {
    title: string;
    lead: string;
    intro: string;
    filterLabel: string;
    filterAll: string;
    categories: Record<CategoryId, string>;
    published: string;
    updated: string;
    author: string;
    inShort: string;
    categoryLabel: string;
    contentUpdated: string;
    sources: string;
    toc: string;
    relatedCategories: string;
    /** Auteursrechtvermelding onder elk artikel; {jaar} = jaar van publicatie. */
    copyright: string;
    topics: string;
    checklist: string;
    printChecklist: string;
    disclaimer: string;
    otherLanguage: string;
    otherLanguageNote: string;
    empty: string;
    readingTime: string;
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    knowledgeTitle: string;
    contactTitle: string;
    sectorsTitle: string;
    kvk: string;
    privacy: string;
    terms: string;
    disclaimer: string;
  };
  legal: {
    privacy: LegalPage;
    terms: LegalPage;
    disclaimer: LegalPage;
  };
  notFound: { title: string; text: string; home: string };
  /** Pagina over de digitale werkwijze. */
  digital: {
    navLabel: string;
    title: string;
    headline: string;
    intro: string;
    blocksTitle: string;
    blocks: { title: string; text: string }[];
    videoTitle: string;
    videoText: string;
    videoPending: string;
  };
  /** Samenwerking met zusteronderneming Dutch Expert Payroll. */
  partner: {
    /** true: extra nadruk (eigen sectie op home, menu-item, extra regel bij diensten). */
    emphasis: boolean;
    eyebrow: string;
    title: string;
    /** Alinea's gescheiden door een lege regel. */
    text: string;
    points: string[];
    /** Kop van het kader; leeg = bedrijfsnaam. */
    boxTitle?: string;
    separate: string;
    linkLabel: string;
    pending: string;
    homeText: string;
    homeLink: string;
    /** Kort label voor menu, footer en dienstenoverzicht (alleen bij emphasis). */
    navLabel: string;
    serviceShort: string;
  };
}
