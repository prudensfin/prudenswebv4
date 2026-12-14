/**
 * Ingebedde onderdelen in kennisbankartikelen. In de markdown (lokaal of Storyblok) staat
 * een losse regel `[[sleutel]]`, bijvoorbeeld `[[rekenhulp:eenmanszaak-bv]]` of
 * `[[grafiek:zelfstandigenaftrek]]`. Article.astro vervangt die door het onderdeel.
 */
import type { Reeks, Kerncijfer } from '../components/grafieken/Staafgrafiek.astro';
import type { Segment as KostenSegment } from '../components/grafieken/Kostenbalk.astro';
import type { Deel as EliminatieDeel } from '../components/grafieken/Eliminatiebalk.astro';
import type { RekenhulpId } from './rekenhulpen/register';
import type { Knoop } from '../components/schemas/Holdingschema.astro';
import type { Eenheid } from '../components/schemas/Groepsstructuur.astro';
import type { Stap as TijdlijnStap } from '../components/schemas/Tijdlijn.astro';
import { bereken as werkgeverslasten, groepeer, loondoorbetaling } from './rekenhulpen/werkgeverslasten';
import { EMBEDS_EN, EMBEDS_TR } from './embeds-vertaling';
import type { Taal } from './rekenhulpen/taal';

export interface GrafiekEmbed {
  soort: 'grafiek';
  props: {
    titel?: string;
    bovenschrift?: string;
    kopcijfer?: string;
    ondertitel?: string;
    categorieen: string[];
    reeksen: Reeks[];
    max?: number;
    stappen?: number;
    kerncijfers?: Kerncijfer[];
    voetnoot?: string;
    beschrijving: string;
    decimalen?: number;
  };
}
export interface KostenbalkEmbed {
  soort: 'kostenbalk';
  props: {
    bovenschrift?: string;
    linksLabel: string;
    linksWaarde: string;
    rechtsLabel: string;
    rechtsWaarde: string;
    segmenten: KostenSegment[];
    totaalLabel?: string;
    totaalWaarde?: string;
    voetnoot?: string;
  };
}
export interface RekenhulpEmbed {
  soort: 'rekenhulp';
  id: RekenhulpId;
  props?: Record<string, unknown>;
}
/** Verwijzing naar rekenhulpen (sectie Rekenhulpen). Zonder items wordt niets getoond. */
export interface RekenhulpLinksEmbed {
  soort: 'rekenhulplinks';
  titel: string;
  items: { titel: string; tekst: string; href: string }[];
}
export interface GroepsstructuurEmbed {
  soort: 'groepsstructuur';
  props: { titel?: string; kringLabel?: string; top: Eenheid; onderschrift?: string };
}
export interface EliminatieEmbed {
  soort: 'eliminatie';
  props: { titel: string; ondertitel?: string; delen: EliminatieDeel[]; voorLabel?: string; naLabel?: string; voetnoot?: string };
}
export interface HoldingschemaEmbed {
  soort: 'holdingschema';
  props: { soort: 'keten' | 'waaier' | 'samen'; titel?: string; knopen: Knoop[]; rij?: Knoop[]; onder?: Knoop; onderschrift?: string };
}
export interface TijdlijnEmbed {
  soort: 'tijdlijn';
  props: { variant: 'verticaal' | 'horizontaal'; titel?: string; stappen: TijdlijnStap[]; onderschrift?: string };
}
export interface TonnageKaartEmbed {
  soort: 'tonnagekaart';
  props: { variant: 'management' | 'aansluiting'; nt?: number; dagen?: number; commercieel?: number };
}
export type Embed = TonnageKaartEmbed | TijdlijnEmbed | HoldingschemaEmbed | GrafiekEmbed | KostenbalkEmbed | RekenhulpEmbed | RekenhulpLinksEmbed | GroepsstructuurEmbed | EliminatieEmbed;

const euro0 = (n: number) => '€\u00a0' + Math.round(n).toLocaleString('nl-NL');

// Voorbeeld werkgeverskosten 2027 (zelfde rekenkern als de rekenhulp).
const wgVoorbeeld = werkgeverslasten({
  jaar: 2027,
  brutoMaand: 3000,
  awf: 'laag',
  aof: 'laag',
  vakantiegeld: 0.08,
  whk: 0.015,
  pensioenMaand: 200,
  overigMaand: 100,
  aantal: 1,
});
const ziekte = loondoorbetaling(3000, 1, 0.7);

export const EMBEDS: Record<string, Embed> = {
  // De jaarrekening
  'tool:publicatie-grootteklasse': { soort: 'rekenhulp', id: 'publicatie-grootteklasse' },
  'tool:grootteklasse': { soort: 'rekenhulp', id: 'grootteklasse' },
  'tool:jaarrekeningtermijnen': { soort: 'rekenhulp', id: 'jaarrekeningtermijnen' },
  'tool:kengetallen': { soort: 'rekenhulp', id: 'kengetallen' },
  'tool:tonnage': { soort: 'rekenhulp', id: 'tonnage' },
  'tool:tonnage-vergelijking': { soort: 'rekenhulp', id: 'tonnage-vergelijking' },
  'tool:asset-crew-split': { soort: 'rekenhulp', id: 'asset-crew-split' },
  'schema:scheepsmanagement': { soort: 'tonnagekaart', props: { variant: 'management' } },
  'schema:tonnage-aansluiting': { soort: 'tonnagekaart', props: { variant: 'aansluiting' } },
  'grafiek:tonnageschijven': {
    soort: 'grafiek',
    props: {
      titel: 'Forfaitaire winst per 1.000 nettoton per dag',
      ondertitel: 'Wettelijke tonnagetabel 2026 en 2027 (bedragen per schijf, progressief toegepast)',
      categorieen: ['Tot en met 1.000 NT', '1.000 – 10.000 NT', '10.000 – 25.000 NT', '25.000 – 50.000 NT', 'Boven 50.000 NT*'],
      reeksen: [{ naam: 'Winst per dag per 1.000 NT', kleur: 'petrol', waarden: [9.08, 6.81, 4.54, 2.27, 0.5] }],
      max: 10,
      stappen: 5,
      decimalen: 2,
      voetnoot:
        '* Onder bijzondere wettelijke voorwaarden. Anders wordt het bedrag voor het gedeelte boven 50.000 NT vermeerderd met € 1,77, zodat effectief € 2,27 geldt.',
      beschrijving:
        'Staafgrafiek van de wettelijke tonnagetabel 2026 en 2027: € 9,08 tot en met 1.000 nettoton, € 6,81 van 1.000 tot 10.000, € 4,54 van 10.000 tot 25.000, € 2,27 van 25.000 tot 50.000 en € 0,50 boven 50.000 nettoton, onder voorwaarden; anders effectief € 2,27.',
    },
  },
  'schema:scheepvaartgroep': {
    soort: 'holdingschema',
    props: {
      soort: 'waaier',
      titel: 'Internationale scheepvaartgroep met afzonderlijke scheepsvennootschappen',
      knopen: [
        { naam: 'Internationale aandeelhouders', sub: 'Eigendom en investeringen' },
        { naam: 'Shipping Holding B.V.', sub: 'Nederland', nadruk: true },
      ],
      rij: [
        { naam: 'Vessel A B.V.', sub: '20.000 NT' },
        { naam: 'Vessel B B.V.', sub: '30.000 NT' },
        { naam: 'Vessel C B.V.', sub: '60.000 NT' },
        { naam: 'Management B.V.', sub: 'Technisch en bemanningsbeheer' },
      ],
      onderschrift:
        'Illustratieve structuur met afzonderlijke scheepsvennootschappen en een managementmaatschappij. De fiscale kwalificatie moet per vennootschap en voor een eventuele fiscale eenheid worden beoordeeld.',
    },
  },
  'schema:jaarrekening-fasen': {
    soort: 'tijdlijn',
    props: {
      variant: 'horizontaal',
      titel: 'Vier afzonderlijke handelingen',
      stappen: [
        { titel: 'Opmaken', wie: 'Bestuur', tekst: 'Verwerken, waarderen en presenteren van de financiële gegevens volgens de verslaggevingsregels.', wanneer: 'Binnen 5 maanden, max. 5 maanden verlenging' },
        { titel: 'Ondertekenen', wie: 'Bestuurders en commissarissen', tekst: 'Ontbreekt een vereiste handtekening, dan wordt de reden vermeld.' },
        { titel: 'Vaststellen', wie: 'Algemene vergadering', tekst: 'Formele aanvaarding van de jaarrekening; niet automatisch decharge.' },
        { titel: 'Deponeren', wie: 'Bij de KvK', tekst: 'Openbaarmaking van de wettelijk vereiste stukken.', wanneer: 'Binnen 8 dagen na vaststelling' },
      ],
      onderschrift: 'Zijn alle aandeelhouders tevens bestuurder of commissaris, dan kan de ondertekening tevens gelden als vaststelling (zie hoofdstuk 16).',
    },
  },
  'schema:jaarproces': {
    soort: 'tijdlijn',
    props: {
      variant: 'verticaal',
      titel: 'Het jaarlijkse financiële proces',
      stappen: [
        { titel: 'Financiële administratie', tekst: 'Volledige en actuele verwerking gedurende het boekjaar.' },
        { titel: 'Jaarafsluiting', tekst: 'Balansposten, waarderingen en afsluitingscorrecties.' },
        { titel: 'Jaarrekening', tekst: 'Financiële verslaggeving volgens het toepasselijke regime.' },
        { titel: 'Ondertekening en vaststelling', tekst: 'Formele vennootschappelijke besluitvorming.' },
        { titel: 'Deponering', tekst: 'Openbaarmaking van de wettelijk vereiste gegevens.' },
        { titel: 'Financiële analyse', tekst: 'Beoordeling van prestaties, risico’s en toekomstige ontwikkelingen.' },
      ],
    },
  },
  // Holdingstructuur
  'schema:holding-eenvoudig': {
    soort: 'holdingschema',
    props: {
      soort: 'keten',
      titel: 'Eenvoudige holdingstructuur',
      knopen: [
        { naam: 'Ondernemer', sub: 'Privé-aandeelhouder' },
        { naam: 'Holding B.V.', sub: 'Vermogen en investeringen', belang: '100%', nadruk: true },
        { naam: 'Werkmaatschappij B.V.', sub: 'Operationele bedrijfsactiviteiten', belang: '100%' },
      ],
    },
  },
  'schema:holding-meerdere': {
    soort: 'holdingschema',
    props: {
      soort: 'waaier',
      titel: 'Holding met meerdere vennootschappen',
      knopen: [
        { naam: 'Aandeelhouder' },
        { naam: 'Holding B.V.', sub: 'Deelnemingen en vermogen', nadruk: true },
      ],
      rij: [
        { naam: 'Werkmaatschappij A B.V.', sub: 'Handel' },
        { naam: 'Werkmaatschappij B B.V.', sub: 'Logistiek' },
        { naam: 'Vastgoed B.V.', sub: 'Bedrijfspanden' },
        { naam: 'Investeringsmaatschappij B.V.', sub: 'Deelnemingen en investeringen' },
      ],
      onderschrift: 'Afzonderlijke vennootschappen kunnen worden gebruikt om activiteiten, eigendomsrechten en risico’s te organiseren.',
    },
  },
  'schema:holding-meerdere-aandeelhouders': {
    soort: 'holdingschema',
    props: {
      soort: 'samen',
      titel: 'Meerdere ondernemers met persoonlijke holdings',
      knopen: [{ naam: 'Aandeelhouder A' }, { naam: 'Aandeelhouder B' }, { naam: 'Aandeelhouder C' }],
      rij: [
        { naam: 'Holding A B.V.', belang: '40%' },
        { naam: 'Holding B B.V.', belang: '35%' },
        { naam: 'Holding C B.V.', belang: '25%' },
      ],
      onder: { naam: 'Gezamenlijke werkmaatschappij', sub: '100% van de aandelen' },
    },
  },
  'grafiek:excessief-lenen': {
    soort: 'grafiek',
    props: {
      bovenschrift: 'Algemene grens voor schulden bij de eigen vennootschap',
      kopcijfer: '€ 500.000 → € 100.000',
      ondertitel: 'Voorgestelde verlaging in vijf stappen van € 80.000 tussen 2026 en 2031.',
      categorieen: ['2026', '2027*', '2028*', '2029*', '2030*', '2031*'],
      reeksen: [{ naam: 'Algemene grens', kleur: 'petrol', waarden: [500000, 420000, 340000, 260000, 180000, 100000] }],
      max: 600000,
      voetnoot: '* Voorstel in de novelle box 3 (Kamerstuk 37 053), nog niet definitief vastgesteld.',
      beschrijving: 'Staafgrafiek grens excessief lenen: € 500.000 in 2026, voorgesteld € 420.000 in 2027, € 340.000 in 2028, € 260.000 in 2029, € 180.000 in 2030 en € 100.000 in 2031.',
    },
  },
  'rekenhulp:dividend': { soort: 'rekenhulp', id: 'dividend' },
  'rekenhulp:verkoop': { soort: 'rekenhulp', id: 'verkoop' },
  'rekenhulp:fiscale-eenheid': { soort: 'rekenhulp', id: 'fiscale-eenheid' },
  // Geconsolideerde jaarrekening
  'schema:consolidatiekring': {
    soort: 'groepsstructuur',
    props: {
      top: {
        naam: 'Holding B.V.',
        land: 'Nederland',
        dochters: [
          { naam: 'Werkmaatschappij A', land: 'Nederland', belang: '100%' },
          { naam: 'Werkmaatschappij B', land: 'Duitsland', belang: '100%', dochters: [{ naam: 'Dochtermaatschappij', land: 'Frankrijk', belang: '100%' }] },
          { naam: 'Werkmaatschappij C', land: 'Turkije', belang: '80%' },
        ],
      },
      onderschrift:
        'Bij integrale consolidatie worden ook indirecte en buitenlandse dochtermaatschappijen opgenomen wanneer zij binnen de consolidatiekring vallen. Het belang van derden (20%) in werkmaatschappij C wordt afzonderlijk verwerkt.',
    },
  },
  'grafiek:eliminaties-omzet': {
    soort: 'eliminatie',
    props: {
      titel: 'Het effect van consolidatie-eliminaties',
      ondertitel: 'Voorbeeld van een holding met twee werkmaatschappijen',
      delen: [
        { label: 'Externe omzet', bedrag: 14_000_000 },
        { label: 'Onderlinge goederenleveringen', bedrag: 1_000_000, intern: true },
        { label: 'Interne managementvergoedingen', bedrag: 200_000, intern: true },
      ],
      naLabel: 'Geconsolideerde netto-omzet',
      voetnoot:
        'Na eliminatie van € 1.200.000 aan interne omzet bedraagt de geconsolideerde netto-omzet € 14.000.000. Dat ligt onder de omzetgrens van € 15 miljoen voor kleine groepen. Het balanstotaal en het aantal werknemers moeten afzonderlijk worden beoordeeld.',
    },
  },
  'rekenhulp:groottetoets': { soort: 'rekenhulp', id: 'groottetoets' },
  'rekenhulp:voorraadwinst': { soort: 'rekenhulp', id: 'voorraadwinst' },
  'grafiek:werkgeverskosten': {
    soort: 'kostenbalk',
    props: {
      bovenschrift: 'Voorbeeld 2027 (voorlopig) · vast arbeidscontract · kleine werkgever',
      linksLabel: 'Bruto maandsalaris',
      linksWaarde: '€ 3.000',
      rechtsLabel: 'Totale personeelskosten per maand',
      rechtsWaarde: euro0(wgVoorbeeld.totaalMaand),
      segmenten: groepeer(wgVoorbeeld).map((g) => ({ label: g.label, bedrag: g.bedrag })),
      totaalLabel: 'Totale jaarlijkse kosten',
      totaalWaarde: euro0(wgVoorbeeld.totaalJaar),
      voetnoot: 'Illustratieve pensioen- en overige kosten. Premie Werkhervattingskas gesteld op 1,50%.',
    },
  },
  'grafiek:minimumloon': {
    soort: 'grafiek',
    props: {
      titel: 'Wettelijk minimumuurloon',
      ondertitel: 'Werknemers vanaf 21 jaar, bruto per uur, exclusief vakantiegeld.',
      categorieen: ['1 jan. 2026', '1 jul. 2026', '1 jan. 2027'],
      reeksen: [{ naam: 'Minimumuurloon', kleur: 'petrol', waarden: [14.71, 14.99, 15.29] }],
      max: 20,
      decimalen: 2,
      voetnoot: 'Bron: Rijksoverheid, bedragen minimumloon 2026 en 2027.',
      beschrijving: 'Staafgrafiek wettelijk minimumuurloon vanaf 21 jaar: € 14,71 per 1 januari 2026, € 14,99 per 1 juli 2026 en € 15,29 per 1 januari 2027.',
    },
  },
  'grafiek:loondoorbetaling-ziekte': {
    soort: 'grafiek',
    props: {
      titel: 'Loondoorbetaling bij langdurige ziekte',
      ondertitel: 'Voorbeeld: € 3.000 bruto per maand, twee volledige jaren.',
      categorieen: ['Eerste jaar (100%)*', 'Tweede jaar (70%)'],
      reeksen: [{ naam: 'Bruto loondoorbetaling', kleur: 'petrol', waarden: [ziekte.jaar1, ziekte.jaar2] }],
      max: 40000,
      kerncijfers: [{ label: 'Totale bruto loondoorbetaling', waarde: euro0(ziekte.totaal) }],
      voetnoot: '* Uitgaande van 100% loondoorbetaling op grond van cao of arbeidsovereenkomst; wettelijk geldt minimaal 70%. Exclusief werkgeverspremies, vakantiegeld, re-integratie en vervangend personeel.',
      beschrijving: `Staafgrafiek loondoorbetaling bij ziekte: eerste jaar ${euro0(ziekte.jaar1)}, tweede jaar ${euro0(ziekte.jaar2)}, totaal ${euro0(ziekte.totaal)}.`,
    },
  },
  'rekenhulp:werkgeverslasten': { soort: 'rekenhulp', id: 'werkgeverslasten' },
  'grafiek:zelfstandigenaftrek': {
    soort: 'grafiek',
    props: {
      bovenschrift: 'Zelfstandigenaftrek per kalenderjaar',
      kopcijfer: '€ 6.310 → € 900',
      ondertitel: 'Een afname van circa 86% tussen 2022 en 2027.',
      categorieen: ['2022', '2023', '2024', '2025', '2026', '2027*'],
      reeksen: [{ naam: 'Zelfstandigenaftrek', kleur: 'petrol', waarden: [6310, 5030, 3750, 2470, 1200, 900] }],
      max: 8000,
      voetnoot: '* 2027: voorlopig, onder voorbehoud van definitieve besluitvorming.',
      beschrijving:
        'Staafgrafiek: afbouw van de zelfstandigenaftrek van € 6.310 in 2022 naar € 5.030 in 2023, € 3.750 in 2024, € 2.470 in 2025, € 1.200 in 2026 en € 900 in 2027.',
    },
  },
  'grafiek:netto-inkomen-2027': {
    soort: 'grafiek',
    props: {
      titel: 'Eenmanszaak versus B.V.',
      ondertitel: 'Netto privé beschikbaar bij volledige winstuitkering, op basis van de voorlopige cijfers voor 2027.',
      categorieen: ['Winst € 70.000', 'Winst € 100.000', 'Winst € 150.000'],
      reeksen: [
        { naam: 'Eenmanszaak', kleur: 'zeegroen', waarden: [50538, 64011, 89283] },
        { naam: 'B.V.', kleur: 'petrol', waarden: [47032, 64815, 95575] },
      ],
      max: 120000,
      kerncijfers: [
        { label: 'Winst € 70.000', waarde: '€ 3.506', toelichting: 'Voordeel eenmanszaak' },
        { label: 'Winst € 100.000', waarde: '€ 804', toelichting: 'Voordeel B.V.' },
        { label: 'Winst € 150.000', waarde: '€ 6.292', toelichting: 'Voordeel B.V.' },
      ],
      voetnoot: 'Exclusief aanvullende kosten van een B.V. en persoonlijke fiscale omstandigheden.',
      beschrijving:
        'Staafgrafiek netto inkomen 2027. Bij € 70.000 winst: eenmanszaak € 50.538, B.V. € 47.032. Bij € 100.000: eenmanszaak € 64.011, B.V. € 64.815. Bij € 150.000: eenmanszaak € 89.283, B.V. € 95.575.',
    },
  },
  'rekenhulp:eenmanszaak-bv': { soort: 'rekenhulp', id: 'eenmanszaak-bv' },
  // Plek voor rekenhulpen bij Werkgeverschap (werkgeverskosten, WKR, expatregeling, premies); vullen zodra ze gebouwd zijn.
  'rekenhulpen:werkgeverschap': { soort: 'rekenhulplinks', titel: 'Rekenhulpen bij dit onderwerp', items: [] },
};

export type Segment = { html: string } | { embed: Embed; sleutel: string };

/** Splitst artikel-HTML op `<p>[[sleutel]]</p>`; onbekende sleutels verdwijnen. Grafieken en schema's in de taal van het artikel. */
export function splitEmbeds(html: string, taal: Taal = 'nl'): Segment[] {
  const vertaald = taal === 'en' ? EMBEDS_EN : taal === 'tr' ? EMBEDS_TR : {};
  const delen: Segment[] = [];
  const re = /<p>\s*\[\[([a-z0-9:-]+)\]\]\s*<\/p>/g;
  let laatst = 0;
  for (const m of html.matchAll(re)) {
    delen.push({ html: html.slice(laatst, m.index) });
    const embed = vertaald[m[1]] ?? EMBEDS[m[1]];
    if (embed && !(embed.soort === 'rekenhulplinks' && !embed.items.length)) delen.push({ embed, sleutel: m[1] });
    laatst = m.index! + m[0].length;
  }
  delen.push({ html: html.slice(laatst) });
  return delen.filter((d) => !('html' in d) || d.html.trim());
}
