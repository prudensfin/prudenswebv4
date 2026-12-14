/**
 * Vaste testberekeningen voor alle hulpmiddelen: normale gevallen (rekenvoorbeelden uit de artikelen),
 * grensgevallen, negatieve resultaten, afronding en ongeldige invoer.
 * Draaien na elke parameterwijziging: `npm run test:hulpmiddelen`.
 */
import assert from 'node:assert/strict';
import * as tonnage from '../src/lib/rekenhulpen/tonnage';
import * as jr from '../src/lib/rekenhulpen/jaarrekening';
import * as cons from '../src/lib/rekenhulpen/consolidatie';
import * as holding from '../src/lib/rekenhulpen/holding';
import * as ebv from '../src/lib/rekenhulpen/eenmanszaak-bv';
import * as wg from '../src/lib/rekenhulpen/werkgeverslasten';
import * as pf from '../src/lib/rekenhulpen/personeel-fiscaal';
import * as lv from '../src/lib/rekenhulpen/loon-vermogen';
import * as btw from '../src/lib/rekenhulpen/btw';
import * as st from '../src/lib/rekenhulpen/structuren';
import * as sv from '../src/lib/rekenhulpen/scheepvaart';

let n = 0;
const test = (naam: string, fn: () => void) => {
  try {
    fn();
    n++;
  } catch (e) {
    console.error(`✗ ${naam}`);
    throw e;
  }
};
const bijna = (a: number, b: number, eps = 0.005) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const basis = { dagen: 365, aandeel: 1, management: false, verlaagd: true };

// Tonnageregime (artikel §11–§26)
test('tonnage 20.000 NT', () => {
  const s = tonnage.schip({ ...basis, nt: 20_000 });
  bijna(s.dagwinst, 115.77);
  bijna(s.winst, 42_256.05);
  bijna(tonnage.vpb(s.winst), 8_028.65);
});
test('tonnage scheepsmanagement −75%', () => {
  const s = tonnage.schip({ ...basis, nt: 20_000, management: true });
  bijna(s.winst, 10_564.01);
  bijna(tonnage.vpb(s.winst), 2_007.16);
});
test('tonnage boven 50.000 NT: verlaagd alleen na bevestiging', () => {
  bijna(tonnage.schip({ ...basis, nt: 60_000 }).dagwinst, 200.22);
  bijna(tonnage.schip({ ...basis, nt: 60_000, verlaagd: false }).dagwinst, 217.92);
  bijna(tonnage.schip({ ...basis, nt: 60_000, verlaagd: false }).winst, 79_540.8);
});
test('tonnage mede-eigendom 25%', () => bijna(tonnage.schip({ ...basis, nt: 30_000, aandeel: 0.25 }).winst, 13_671.08));
test('tonnage vloot per schip, daarna optellen', () => {
  const v = tonnage.vloot([10_000, 20_000, 30_000].map((nt) => ({ ...basis, nt, management: true })));
  bijna(v.tonnagewinst, 30_656.35);
  bijna(v.vpb, 5_824.71);
  // Niet samenvoegen: één schip van 60.000 NT geeft een andere uitkomst.
  assert.notEqual(v.tonnagewinst, tonnage.schip({ ...basis, nt: 60_000, management: true }).winst);
});
test('tonnage vergelijking € 1 mln', () => {
  const c = tonnage.vergelijking(1_000_000, 42_256.05);
  bijna(c.regulier, 244_400);
  bijna(c.verschil, 236_371.35);
});
test('tonnage verlies en ongeldige invoer', () => {
  const c = tonnage.vergelijking(-500_000, 42_256.05);
  assert.equal(c.regulier, 0);
  bijna(c.naTonnage, -508_028.65);
  assert.equal(tonnage.schip({ ...basis, nt: -5 }).winst, 0);
  assert.equal(tonnage.schip({ ...basis, nt: 20_000, aandeel: 3 }).winst, 42_256.05);
});
test('asset/crew split', () => {
  const r = tonnage.assetCrewSplit({ kostenKaal: 30e6, kostenTotaal: 50e6, crewVervoer: 20, crewTotaal: 40, winst: 2e6 });
  bijna(r.gemiddeld, 0.55);
  bijna(r.vervoer, 1_100_000);
  assert.equal(tonnage.assetCrewSplit({ kostenKaal: 1, kostenTotaal: 0, crewVervoer: 1, crewTotaal: 0, winst: 100 }).vervoer, 0);
});

// Jaarrekening
test('grootteklasse per jaar', () => {
  assert.equal(jr.klasseVanJaar({ balans: 300_000, omzet: 600_000, werknemers: 5 }), 'micro');
  assert.equal(jr.klasseVanJaar({ balans: 5_000_000, omzet: 10_000_000, werknemers: 40 }), 'klein');
  assert.equal(jr.klasseVanJaar({ balans: 20_000_000, omzet: 40_000_000, werknemers: 200 }), 'middelgroot');
  assert.equal(jr.klasseVanJaar({ balans: 30_000_000, omzet: 60_000_000, werknemers: 300 }), 'groot');
});
test('termijnen jaarrekening 2026', () => {
  const t = jr.termijnen({ eindeBoekjaar: new Date(Date.UTC(2026, 11, 31)), verlenging: false, ondertekeningIsVaststelling: false });
  assert.equal(iso(t.opmaak), '2027-05-31');
  assert.equal(iso(t.vaststellingUiterlijk!), '2027-07-31');
  assert.equal(iso(t.deponering), '2027-08-08');
  const dga = jr.termijnen({ eindeBoekjaar: new Date(Date.UTC(2026, 11, 31)), verlenging: false, ondertekeningIsVaststelling: true });
  assert.equal(iso(dga.deponering), '2027-06-08');
});
test('kengetallen en deling door nul', () => {
  const k = jr.kengetallen({ balanstotaal: 1e6, eigenVermogen: 4e5, vlottendeActiva: 6e5, voorraden: 1.5e5, kortlopendeSchulden: 4e5, omzet: 2e6, nettowinst: 2e5 });
  bijna(k.solvabiliteit!, 0.4);
  bijna(k.currentRatio!, 1.5);
  bijna(k.quickRatio!, 1.125);
  assert.equal(jr.kengetallen({ balanstotaal: 0, eigenVermogen: 0, vlottendeActiva: 0, voorraden: 0, kortlopendeSchulden: 0, omzet: 0, nettowinst: 0 }).solvabiliteit, null);
});

// Consolidatie
test('voorraadwinst pro rata', () => {
  const v = cons.voorraadwinst({ inkoop: 800_000, verkoop: 1_000_000, aanwezig: 0.25 });
  bijna(v.nietGerealiseerd, 50_000);
  bijna(cons.voorraadwinst({ inkoop: 800_000, verkoop: 1_000_000, aanwezig: 2 }).nietGerealiseerd, 200_000);
});

// Holding
test('Vpb en box 2', () => {
  bijna(holding.vpb(1_000_000), 244_400);
  assert.equal(holding.vpb(-100), 0);
  bijna(holding.box2(100_000, 2026), 68_843 * 0.245 + 31_157 * 0.31);
});

// Eenmanszaak of B.V.
test('eenmanszaak/B.V. plausibel en zonder negatieve belasting', () => {
  const u = ebv.bereken({ jaar: 2026, winst: 100_000, salaris: 58_000, extraKosten: 0, dividendDeel: 1 } as ebv.Invoer);
  assert.ok(u.eenmanszaak.netto < 100_000 && u.eenmanszaak.netto > 0);
  const nul = ebv.bereken({ jaar: 2026, winst: 0, salaris: 0, extraKosten: 0, dividendDeel: 0 } as ebv.Invoer);
  assert.ok(nul.eenmanszaak.inkomstenbelasting >= 0 && nul.bv.vpb >= 0);
});

// Werkgeverslasten (artikel: € 4.112,83 per maand, 37,1%)
test('werkgeverslasten 2027 voorbeeld', () => {
  const u = wg.bereken({ jaar: 2027, brutoMaand: 3000, awf: 'laag', aof: 'laag', vakantiegeld: 0.08, whk: 0.015, pensioenMaand: 200, overigMaand: 100, aantal: 1 });
  bijna(u.totaalMaand, 4_112.83, 0.01);
  bijna(u.opslag, 0.371, 0.0005);
});

test('inkomstenbelasting 2026, loon € 60.000', () => {
  const u = pf.inkomstenbelasting({ jaar: 2026, arbeid: 60_000, overig: 0, aftrek: 0 });
  bijna(u.heffing, 21_832.22);
  bijna(u.ahk, 1_178.71);
  bijna(u.ak, 4_747.04);
  bijna(u.teBetalen, 15_906.47);
});
test('inkomstenbelasting: kortingen nooit hoger dan de heffing', () => {
  const u = pf.inkomstenbelasting({ jaar: 2027, arbeid: 8_000, overig: 0, aftrek: 0 });
  assert.equal(u.teBetalen, 0);
});
test('expatregeling 2027: 27% en salarisnorm', () => {
  const a = pf.expatregeling({ jaar: 2027, loon: 80_000, categorie: 'normaal', overgang: false });
  bijna(a.vergoeding, 21_600);
  const b = pf.expatregeling({ jaar: 2027, loon: 60_000, categorie: 'normaal', overgang: false });
  bijna(b.vergoeding, 6_113);
  assert.ok(b.beperktDoorNorm);
  const c = pf.expatregeling({ jaar: 2027, loon: 300_000, categorie: 'onderzoek', overgang: true });
  bijna(c.vergoeding, 81_900);
  const d = pf.expatregeling({ jaar: 2026, loon: 45_000, categorie: 'normaal', overgang: false });
  assert.ok(d.geenRecht);
});
test('werkkostenregeling 2027', () => {
  const u = pf.werkkostenregeling(2027, 500_000, 12_000);
  bijna(u.vrijeRuimte, 9_820);
  bijna(u.overschrijding, 2_180);
  bijna(u.eindheffing, 1_744);
});
test('gebruikelijk loon: hoogste van drie', () => {
  assert.equal(pf.gebruikelijkLoon({ jaar: 2027, vergelijkbaar: 55_000, werknemer: 0, huidig: 50_000 }).gebruikelijk, 60_000);
  const u = pf.gebruikelijkLoon({ jaar: 2026, vergelijkbaar: 70_000, werknemer: 65_000, huidig: 50_000 });
  assert.equal(u.basis, 'vergelijkbaar');
  bijna(u.tekort, 20_000);
});
test('box 3 2026: sparen en beleggen', () => {
  const u = lv.box3({ jaar: 2026, spaar: 100_000, overig: 100_000, schulden: 0, partner: false });
  bijna(u.totaalRendement, 7_280);
  assert.equal(u.grondslag, 140_643);
  bijna(u.voordeel, 5_119.41);
  bijna(u.belasting, 1_842.99);
  const p = lv.box3({ jaar: 2026, spaar: 100_000, overig: 0, schulden: 0, partner: true });
  assert.equal(p.belasting, 0);
});
test('box 3: schulden boven drempel', () => {
  const u = lv.box3({ jaar: 2027, spaar: 0, overig: 200_000, schulden: 13_900, partner: false });
  bijna(u.rendementSchuld, 285);
  bijna(u.totaalRendement, 12_760 - 285);
});
test('bijtelling: emissievrij met cap en overige auto', () => {
  bijna(lv.bijtelling({ belastingjaar: 2026, cataloguswaarde: 45_000, emissievrij: true, toelating: 2026, eigenBijdrage: 0, loon: 60_000 }).bijtelling, 8_700);
  bijna(lv.bijtelling({ belastingjaar: 2027, cataloguswaarde: 45_000, emissievrij: true, toelating: 2027, eigenBijdrage: 0, loon: 60_000 }).bijtelling, 9_300);
  const f = lv.bijtelling({ belastingjaar: 2026, cataloguswaarde: 40_000, emissievrij: false, toelating: 2026, eigenBijdrage: 1_200, loon: 60_000 });
  bijna(f.bijtelling, 7_600);
  assert.ok(f.belastingExtra > 0);
});
test('transitievergoeding: dienstjaren en evenredig deel', () => {
  bijna(lv.transitievergoeding({ inDienst: new Date(Date.UTC(2020, 0, 1)), einde: new Date(Date.UTC(2026, 0, 1)), maandsalaris: 3_000 }).vergoeding, 6_000);
  const h = lv.transitievergoeding({ inDienst: new Date(Date.UTC(2025, 0, 1)), einde: new Date(Date.UTC(2025, 6, 2)), maandsalaris: 3_000 });
  bijna(h.vergoeding, (1_000 * 182) / 365);
  const m = lv.transitievergoeding({ inDienst: new Date(Date.UTC(1986, 0, 1)), einde: new Date(Date.UTC(2026, 0, 1)), maandsalaris: 8_000 });
  bijna(m.vergoeding, 102_000);
  assert.ok(m.afgetopt);
  assert.ok(!lv.transitievergoeding({ inDienst: new Date(Date.UTC(2020, 0, 1)), einde: new Date(Date.UTC(2027, 2, 1)), maandsalaris: 3_000 }).maxBekend);
});
test('netto-brutoloon: heen en terug gelijk', () => {
  const n = lv.nettoLoon({ jaar: 2026, bruto: 4_000, vakantiegeld: 0.08, pensioen: 0, korting: true });
  bijna(n.jaarloon, 51_840);
  bijna(n.belastingJaar, pf.belastingOverLoon(2026, 51_840));
  const b = lv.brutoVoorNetto({ jaar: 2026, vakantiegeld: 0.08, pensioen: 0, korting: true, netto: n.nettoMaand });
  bijna(b, 4_000, 0.05);
  const z = lv.nettoLoon({ jaar: 2026, bruto: 4_000, vakantiegeld: 0.08, pensioen: 0, korting: false });
  assert.ok(z.belastingJaar > n.belastingJaar);
});
const ymd = (d: Date) => d.toISOString().slice(0, 10);
test('KOR: aanmeldtermijnen gelijk aan Belastingdienst', () => {
  const k = (j: number, m: number, d: number) => btw.korIngang(new Date(Date.UTC(j, m, d)));
  assert.equal(ymd(k(2027, 2, 3).ingang), '2027-04-01');
  assert.equal(ymd(k(2027, 2, 3).uiterlijk), '2027-03-03');
  assert.equal(ymd(k(2027, 2, 4).ingang), '2027-07-01');
  assert.equal(ymd(k(2027, 5, 2).uiterlijk), '2027-06-02');
  assert.equal(ymd(k(2027, 8, 2).uiterlijk), '2027-09-02');
  assert.equal(ymd(k(2026, 11, 3).ingang), '2027-01-01');
  assert.equal(ymd(k(2026, 11, 14).ingang), '2027-04-01');
  const t = btw.korToets({ omzetVorig: 19_000, omzetVerwacht: 21_000, vandaag: new Date(Date.UTC(2027, 0, 10)) });
  assert.ok(t.voldoetVorig && !t.voldoetVerwacht && !t.voldoet);
});
test('btw-aangiftekalender 2027 gelijk aan Belastingdienst', () => {
  const kw = btw.aangiftekalender(2027, 'kwartaal').map((t) => ymd(t.uiterlijk));
  assert.deepEqual(kw, ['2027-04-30', '2027-07-31', '2027-10-31', '2028-01-31']);
  assert.equal(ymd(btw.aangiftekalender(2026, 'kwartaal')[3].uiterlijk), '2027-01-31');
  const m = btw.aangiftekalender(2027, 'maand');
  assert.equal(m.length, 12);
  assert.equal(ymd(m[0].uiterlijk), '2027-02-28');
  assert.equal(ymd(m[11].uiterlijk), '2028-01-31');
  assert.equal(ymd(btw.aangiftekalender(2026, 'jaar')[0].uiterlijk), '2027-03-31');
});
test('plaats van dienst: hoofdregels en uitzonderingen', () => {
  const p = (x: Partial<btw.PlaatsInvoer>) => btw.plaatsVanDienst({ afnemer: 'ondernemer', landAfnemer: 'eu', soort: 'algemeen', locatie: 'nl', onderDrempel: false, ...x });
  assert.equal(p({}).gevolg, 'verlegd-icp');
  assert.equal(p({ landAfnemer: 'buiten' }).gevolg, 'buiten-eu');
  assert.equal(p({ afnemer: 'particulier' }).gevolg, 'nl-btw');
  assert.equal(p({ afnemer: 'particulier', soort: 'opsomming', landAfnemer: 'buiten' }).plaats, 'buiten');
  assert.equal(p({ afnemer: 'particulier', soort: 'opsomming', landAfnemer: 'eu' }).plaats, 'nl');
  assert.equal(p({ afnemer: 'particulier', soort: 'digitaal' }).gevolg, 'buitenlandse-btw-oss');
  assert.equal(p({ afnemer: 'particulier', soort: 'digitaal', onderDrempel: true }).gevolg, 'nl-btw');
  assert.equal(p({ soort: 'onroerend', locatie: 'eu' }).gevolg, 'buitenlandse-btw');
  assert.equal(p({ soort: 'onroerend', locatie: 'nl' }).gevolg, 'nl-btw');
  assert.equal(p({ soort: 'evenement', afnemer: 'particulier', locatie: 'buiten' }).artikel, 'art. 6e');
  assert.equal(p({ soort: 'verhuur-lang', afnemer: 'particulier', landAfnemer: 'eu' }).gevolg, 'buitenlandse-btw-oss');
  assert.equal(p({ soort: 'goederenvervoer' }).gevolg, 'verlegd-icp');
});
test('afschrijving: fiscaal maximum 20% en bodemwaarde gebouw', () => {
  const a = st.afschrijving({ soort: 'overig', aanschaf: 50_000, restwaarde: 5_000, jaren: 3, startmaand: 7, bodemwaarde: 0 });
  bijna(a.rijen[0].commercieel, 7_500);
  bijna(a.rijen[0].fiscaal, 5_000);
  bijna(a.rijen[1].fiscaal, 10_000);
  assert.equal(a.rijen.length, 5);
  bijna(a.rijen[4].boekwaardeFiscaal, 5_000);
  const g = st.afschrijving({ soort: 'gebouw', aanschaf: 500_000, restwaarde: 100_000, jaren: 40, startmaand: 1, bodemwaarde: 300_000 });
  bijna(g.rijen.at(-1)!.boekwaardeFiscaal, 300_000);
  bijna(g.rijen.at(-1)!.boekwaardeCommercieel, 100_000);
  const gw = st.afschrijving({ soort: 'goodwill', aanschaf: 100_000, restwaarde: 0, jaren: 5, startmaand: 1, bodemwaarde: 0 });
  bijna(gw.rijen[0].fiscaal, 10_000);
  assert.equal(gw.rijen.length, 10);
});
test('waardering: multiple min netto schuld', () => {
  const w = st.waardering({ ebitda: 400_000, normalisaties: 50_000, multipleLaag: 4, multipleHoog: 6, nettoSchuld: 300_000, werkkapitaal: 0 });
  bijna(w.scenarios[1].ondernemingswaarde, 2_250_000);
  bijna(w.scenarios[0].aandelenwaarde, 1_500_000);
});
test('inbreng: ruisend versus geruisloos 2026', () => {
  const u = st.inbreng({ jaar: 2026, ondernemingsvermogen: 80_000, stilleReserves: 20_000, goodwill: 100_000, overigInkomen: 60_000, stakingsaftrekGebruikt: false });
  bijna(u.stakingsaftrek, 3_630);
  bijna(u.mkbVrijstelling, 14_778.99);
  bijna(u.inkomstenbelasting, 51_464.23, 0.05);
  bijna(u.zvw, 941.34);
  bijna(u.verkrijgingsprijsGeruisloos, 80_000);
  bijna(u.latentBox2, 68_843 * 0.245 + (120_000 - 68_843) * 0.31, 0.05);
});
test('TCE en break-even', () => {
  const u = sv.tceBreakEven({ vracht: 900_000, reiskosten: 420_000, reisdagen: 35, opexJaar: 2_400_000, kapitaalJaar: 1_500_000, offHire: 15 });
  bijna(u.tce, 480_000 / 35);
  assert.equal(u.verdienDagen, 350);
  bijna(u.breakEven, 3_900_000 / 350);
  bijna(u.resultaatJaar, (480_000 / 35 - 3_900_000 / 350) * 350, 0.5);
});
test('afdrachtvermindering zeevaart 40% en 10%, niet meer dan de afdracht', () => {
  const u = sv.afdrachtverminderingZeevaart({ loonEer: 600_000, loonOverig: 400_000, afdracht: 400_000 });
  bijna(u.vermindering, 280_000);
  bijna(u.toegepast, 280_000);
  const b = sv.afdrachtverminderingZeevaart({ loonEer: 600_000, loonOverig: 400_000, afdracht: 260_000 });
  bijna(b.toegepast, 260_000);
  assert.ok(b.beperkt);
});
console.log(`✓ ${n} testberekeningen geslaagd`);
