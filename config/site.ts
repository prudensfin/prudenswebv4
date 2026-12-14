/**
 * Vaste bedrijfsgegevens. Het btw-nummer wordt bewust niet getoond.
 * Het merk op de site is "Prudens"; de officiële naam staat alleen in footer, contact en juridische pagina's.
 */
export const company = {
  brand: 'Prudens',
  legalName: 'Prudens Financials B.V.',
  tagline: 'Expert in Accountancy & Tax',
  domain: 'https://www.prudens.nl',
  website: 'www.prudens.nl',
  address: ['De Brauwweg 20', '3125 AE Schiedam'],
  phone: '+31 (0)10 484 81 93',
  /** Telefoonnummer voor tel:-links (zonder de (0)). */
  phoneHref: '+31104848193',
  email: 'info@prudens.nl',
  kvk: '81469896',
} as const;

/**
 * Video op de pagina Digitaal werken. Leeg = nette plaatshouder.
 * Ondersteund: een eigen .mp4 in /public (bijv. '/video/werkwijze.mp4') of een YouTube-link.
 */
export const digitalVideo = {
  src: '',
  poster: 'digitalPerson',
} as const;

/** Zusteronderneming. TODO: website invullen zodra die bekend is (leeg = nog geen link). */
export const partner = {
  name: 'Dutch Expert Payroll B.V.',
  url: '',
} as const;

/** True zolang er nog plaatshouders in de bedrijfsgegevens staan. */
export const hasPlaceholders = [company.phone, company.email, company.kvk, ...company.address].some((v) =>
  v.startsWith('['),
);

/** Bronvermelding voor foto's van Unsplash (verplicht volgens de Unsplash-richtlijnen). */
export interface Credit {
  name: string;
  /** Profielpagina van de fotograaf op Unsplash. */
  url: string;
  /** Pagina van de foto op Unsplash. */
  photo: string;
}

/**
 * Sfeerbeelden. Laat `src` leeg voor een rustig vlak in huisstijl. Foto's van Unsplash worden
 * rechtstreeks van images.unsplash.com geladen (zoals Unsplash voorschrijft), in de juiste maat
 * per scherm; eigen foto's zet je in /public of in Storyblok.
 */
export const images: Record<string, { src: string; alt: Record<'nl' | 'en' | 'tr', string>; credit?: Credit }> = {
  hero: {
    src: 'https://images.unsplash.com/photo-1534661305882-578c802eabc1',
    alt: {
      nl: 'Haven in Rotterdam bij zonsopkomst, met boten en hoge gebouwen',
      en: 'Rotterdam harbour at sunrise, with boats and tall buildings',
      tr: 'Gün doğumunda Rotterdam limanı, tekneler ve yüksek binalar',
    },
    credit: {
      name: 'aaron staes',
      url: 'https://unsplash.com/@aaronstaes',
      photo: 'https://unsplash.com/photos/white-and-black-boat-on-dock-during-daytime-8t38mU2vkVc',
    },
  },
  sectorShip: {
    src: 'https://images.unsplash.com/photo-1585713181935-d5f622cc2415',
    alt: {
      nl: 'Containerschip op open zee, van bovenaf gezien',
      en: 'Container ship at sea, seen from above',
      tr: 'Açık denizde konteyner gemisi, yukarıdan görünüm',
    },
    credit: {
      name: 'Venti Views',
      url: 'https://unsplash.com/@ventiviews',
      photo: 'https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M',
    },
  },
  sectorWarehouse: {
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866',
    alt: {
      nl: 'Magazijn met stellingen vol dozen',
      en: 'Warehouse with racks full of boxes',
      tr: 'Kolilerle dolu raflara sahip depo',
    },
    credit: {
      name: 'CHUTTERSNAP',
      url: 'https://unsplash.com/@chuttersnap',
      photo: 'https://unsplash.com/photos/brown-cardboard-boxes-on-white-metal-rack-BNBA1h-NgdY',
    },
  },
  sectorDesk: {
    src: 'https://images.unsplash.com/photo-1498049860654-af1a5c566876',
    alt: {
      nl: 'Rustige werkplek met laptop',
      en: 'Calm workspace with a laptop',
      tr: 'Dizüstü bilgisayarlı sakin bir çalışma alanı',
    },
    credit: {
      name: 'Christopher Gower',
      url: 'https://unsplash.com/@cgower',
      photo: 'https://unsplash.com/photos/silver-macbook-pro-on-white-table-vjMgqUkS8q8',
    },
  },
  canal: {
    src: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4',
    alt: {
      nl: 'Gracht met historische panden in Amsterdam, in de schemering',
      en: 'Canal lined with historic buildings in Amsterdam at dusk',
      tr: 'Alacakaranlıkta Amsterdam’da tarihi binalarla çevrili bir kanal',
    },
    credit: {
      name: 'Azhar J',
      url: 'https://unsplash.com/@azhrjl',
      photo: 'https://unsplash.com/photos/amsterdam-canal-with-historic-buildings-t2hgHV1R7_g',
    },
  },
  airport: {
    src: 'https://images.unsplash.com/photo-1653795163859-9ee39ecc6d62',
    alt: {
      nl: 'Reizigers lopen door een luchthaventerminal',
      en: 'Travellers walking through an airport terminal',
      tr: 'Havalimanı terminalinde yürüyen yolcular',
    },
    credit: {
      name: 'Daniel',
      url: 'https://unsplash.com/@unsplashbydan',
      photo: 'https://unsplash.com/photos/a-group-of-people-walking-through-an-airport-x6tdU7EwAC4',
    },
  },
  book: {
    src: 'https://images.unsplash.com/photo-1593600269510-0816682e80da',
    alt: {
      nl: 'Opengeslagen boek op een lichte tafel',
      en: 'Open book on a light table',
      tr: 'Açık bir masada açık duran kitap',
    },
    credit: {
      name: 'Rich Tervet',
      url: 'https://unsplash.com/@byrichtervet',
      photo: 'https://unsplash.com/photos/white-book-on-white-table-1jUPdfWZgps',
    },
  },
  digitalHero: {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    alt: {
      nl: 'Laptop met financiële grafieken en cijfers',
      en: 'Laptop showing financial charts and figures',
      tr: 'Finansal grafikler ve rakamlar gösteren dizüstü bilgisayar',
    },
    credit: {
      name: 'Carlos Muza',
      url: 'https://unsplash.com/@kmuza',
      photo: 'https://unsplash.com/photos/laptop-computer-on-glass-top-table-hpjSkU2UYSU',
    },
  },
  digitalOffice: {
    src: 'https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2',
    alt: {
      nl: 'Rustige, moderne werkplek met computer',
      en: 'Calm, modern workspace with a computer',
      tr: 'Bilgisayarlı sakin ve modern bir çalışma alanı',
    },
    credit: {
      name: 'Roman Bozhko',
      url: 'https://unsplash.com/@romanbozhko',
      photo: 'https://unsplash.com/photos/silver-imac-on-brown-wooden-desk-PypjzKTUqLo',
    },
  },
  digitalPerson: {
    src: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4',
    alt: {
      nl: 'Persoon werkt op een laptop met een overzicht van cijfers',
      en: 'Person working on a laptop with an overview of figures',
      tr: 'Rakamlara genel bakış içeren dizüstü bilgisayarda çalışan kişi',
    },
    credit: {
      name: 'Campaign Creators',
      url: 'https://unsplash.com/@campaign_creators',
      photo: 'https://unsplash.com/photos/person-using-macbook-pro-pypeCEaJeZY',
    },
  },
  boardroom: {
    src: 'https://images.unsplash.com/photo-1582653291997-079a1c04e5a1',
    alt: {
      nl: 'Vergaderzaal met lange tafel en uitzicht over de stad',
      en: 'Boardroom with a long table and a view over the city',
      tr: 'Şehir manzaralı, uzun masalı toplantı salonu',
    },
    credit: {
      name: 'Danielle Cerullo',
      url: 'https://unsplash.com/@dncerullo',
      photo: 'https://unsplash.com/photos/bIZJRVBLfOM',
    },
  },
  parcels: {
    src: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59',
    alt: {
      nl: 'Bestelbus vol pakketten voor bezorging',
      en: 'Delivery van full of parcels',
      tr: 'Teslimat için kolilerle dolu minibüs',
    },
    credit: {
      name: 'Claudio Schwarz',
      url: 'https://unsplash.com/@purzlbaum',
      photo: 'https://unsplash.com/photos/q8kR_ie6WnI',
    },
  },
  code: {
    src: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4',
    alt: {
      nl: 'Programmeercode op een beeldscherm',
      en: 'Programming code on a screen',
      tr: 'Ekranda yazılım kodu',
    },
    credit: {
      name: 'Chris Ried',
      url: 'https://unsplash.com/@cdr6934',
      photo: 'https://unsplash.com/photos/ieic5Tq8YMk',
    },
  },
  trucks: {
    src: 'https://images.unsplash.com/photo-1766785368863-f2188a8c8b32',
    alt: {
      nl: 'Vrachtwagens op de snelweg in de ochtend',
      en: 'Lorries on the motorway in the morning',
      tr: 'Sabah otoyolda tırlar',
    },
    credit: {
      name: 'Bhargav Panchal',
      url: 'https://unsplash.com/@bhargavpanchal1986',
      photo: 'https://unsplash.com/photos/P0bVatS8Jdw',
    },
  },
  towers: {
    src: 'https://images.unsplash.com/photo-1707077865701-2854996afc4f',
    alt: {
      nl: 'Glazen kantoortorens van onderaf gezien',
      en: 'Glass office towers seen from below',
      tr: 'Aşağıdan görünen cam ofis kuleleri',
    },
    credit: {
      name: 'Robert Stump',
      url: 'https://unsplash.com/@stumpie10',
      photo: 'https://unsplash.com/photos/Vn29R6UZCjI',
    },
  },
  design: {
    src: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea',
    alt: {
      nl: 'Ontwerper werkt met kleurstalen en tekentablet',
      en: 'Designer working with colour swatches and a drawing tablet',
      tr: 'Renk kartelası ve çizim tabletiyle çalışan tasarımcı',
    },
    credit: {
      name: 'Theme Photos',
      url: 'https://unsplash.com/@themephotos',
      photo: 'https://unsplash.com/photos/CGpifH3FjOA',
    },
  },
  rotterdam: {
    src: 'https://images.unsplash.com/photo-1526505917130-857817501277',
    alt: {
      nl: 'Skyline van Rotterdam met de Erasmusbrug in de avond',
      en: 'Rotterdam skyline with the Erasmus Bridge in the evening',
      tr: 'Akşamüstü Erasmus Köprüsü ile Rotterdam silueti',
    },
    credit: {
      name: 'Stijn Hanegraaf',
      url: 'https://unsplash.com/@stijnhanegraaf',
      photo: 'https://unsplash.com/photos/MnVF9RoStbw',
    },
  },
  calculator: {
    src: 'https://images.unsplash.com/photo-1625225233840-695456021cde',
    alt: {
      nl: 'Rekenmachine, pen en blanco papier op een bureau',
      en: 'Calculator, pen and blank paper on a desk',
      tr: 'Masada hesap makinesi, kalem ve boş kâğıt',
    },
    credit: {
      name: 'Mediamodifier',
      url: 'https://unsplash.com/@mediamodifier',
      photo: 'https://unsplash.com/photos/I3HPUolh5hA',
    },
  },
  reports: {
    src: 'https://images.unsplash.com/photo-1707157284454-553ef0a4ed0d',
    alt: {
      nl: 'Financiële rapportages en rekenmachine op een bureau',
      en: 'Financial reports and a calculator on a desk',
      tr: 'Masada finansal raporlar ve hesap makinesi',
    },
    credit: {
      name: 'Jakub Żerdzicki',
      url: 'https://unsplash.com/@jakubzerdzicki',
      photo: 'https://unsplash.com/photos/heiYgqp0Tsk',
    },
  },
  meetingRoom: {
    src: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5',
    alt: {
      nl: 'Lichte vergaderruimte met houten tafel',
      en: 'Bright meeting room with a wooden table',
      tr: 'Ahşap masalı aydınlık toplantı odası',
    },
    credit: {
      name: 'S O C I A L . C U T',
      url: 'https://unsplash.com/@socialcut',
      photo: 'https://unsplash.com/photos/1RT4txDDAbM',
    },
  },
  // Eigen fotografie van het team volgt; tot die tijd een vlak in huisstijl.
  team: {
    src: '',
    alt: { nl: 'Het team van Prudens', en: 'The Prudens team', tr: 'Prudens ekibi' },
  },
};

/**
 * Achtergrondfoto in de paginakop, per pagina. Sleutels verwijzen naar `images`.
 * Laat een waarde leeg ('') om de kop zonder foto (vlak petrolgroen) te tonen.
 */
export const headerImages = {
  services: 'meetingRoom',
  sectors: 'hero',
  knowledge: 'book',
  tools: 'calculator',
  about: 'rotterdam',
  contact: 'canal',
  legal: 'sectorDesk',
  service: {
    boekhouding: 'digitalOffice',
    accountancy: 'reports',
    belastingen: 'calculator',
    salarisadministratie: 'digitalPerson',
    oprichten: 'canal',
    internationaal: 'airport',
  },
  sector: {
    b2b: 'boardroom',
    ecommerce: 'parcels',
    scheepvaart: 'sectorShip',
    online: 'digitalPerson',
    software: 'code',
    'import-export': 'sectorWarehouse',
    logistiek: 'trucks',
    holdings: 'towers',
    media: 'design',
  },
} as const;
