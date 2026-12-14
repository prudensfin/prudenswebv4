/**
 * Verrijkt de HTML van een kennisbankartikel (uit markdown), zodat lokale en Storyblok-artikelen
 * dezelfde vormgeving krijgen zonder extra opmaakcodes in de tekst:
 * - ankers op tussenkoppen (##) en een inhoudsopgave;
 * - "A → B → C" als losse alinea wordt een eenvoudig organogram;
 * - tussenkoppen "Stap 1 — …" worden een genummerd proces;
 * - tussenkoppen "Praktijkvoorbeeld…" worden een rustig kader;
 * - "2027*" krijgt een voetnootteken en een geheel cursieve alinea wordt de bijbehorende voetnoot;
 * - de lijst onder een tussenkop met "checklist" wordt afvinkbaar en afdrukbaar.
 */

export interface TocItem {
  id: string;
  text: string;
  /** Hoofdonderdeel ("deel") dat bij dit onderdeel begint. */
  deel?: string;
}

const strip = (s: string) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' en ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function enhanceArticleHtml(input: string, opts: { printLabel?: string; deelLabel?: string; stapLabel?: string } = {}): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();

  // 1. Ankers op H2's + inhoudsopgave.
  // Een losse regel "[[deel: Titel]]" markeert een hoofdonderdeel; het hoort bij de eerstvolgende H2.
  let deel: string | undefined;
  let deelNr = 0;
  let html = input.replace(/<p>\[\[deel:\s*([^\]]+?)\s*\]\]<\/p>|<h2>([\s\S]*?)<\/h2>/g, (_m, deelTitel: string | undefined, inner: string) => {
    if (deelTitel) {
      deel = deelTitel;
      deelNr += 1;
      return `<p class="artikeldeel"><span class="artikeldeel__nr">${opts.deelLabel ?? 'Deel'} ${deelNr}</span><span class="artikeldeel__titel">${deelTitel}</span></p>`;
    }
    const text = strip(inner);
    let id = slugify(text.replace(/^\d+\.\s*/, '')) || 'onderdeel';
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text, ...(deel ? { deel: strip(deel) } : {}) });
    deel = undefined;
    return `<h2 id="${id}">${inner}</h2>`;
  });

  // 2. Organogram: een alinea die alleen uit "A → B (→ C …)" bestaat.
  html = html.replace(/<p>(?:<strong>)?([^<]{1,300}?(?:\s→\s[^<]{1,120}?)+)(?:<\/strong>)?<\/p>/g, (_m, inner: string) => {
    const parts = inner.split(/\s→\s/).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2) return _m;
    const nodes = parts
      .map((p, i) => `<li class="organogram__laag${i === 0 ? ' organogram__laag--top' : ''}"><span>${p}</span></li>`)
      .join('');
    return `<figure class="organogram" role="img" aria-label="${parts.join(', daaronder ')}"><ol>${nodes}</ol></figure>`;
  });

  // Voetnoten: "2027*" (jaartal met sterretje) krijgt een voetnootteken.
  const hasMarks = /\b(\d{4})\*/.test(html);
  if (hasMarks) {
    html = html.replace(/\b(\d{4})\*/g, '$1<sup class="voetnoot-teken" aria-hidden="true">*</sup>');
    // Een alinea die volledig cursief is, is de toelichting bij die tekens.
    html = html.replace(
      /<p><em>([^<]+)<\/em><\/p>/g,
      '<p class="voetnoot"><span class="voetnoot__teken" aria-hidden="true">*</span><em>$1</em></p>',
    );
  }

  // Checklist: de eerste lijst onder een tussenkop met "checklist" wordt afvinkbaar en afdrukbaar.
  html = html.replace(
    /(<h2 id="[^"]*">[^<]*(?:checklist|kontrol listesi)[^<]*<\/h2>)([\s\S]*?)(?=<h2[\s>]|$)/i,
    (_m, head: string, body: string) => {
      let n = 0;
      // Alle lijsten in dit onderdeel (ook groepen onder ###-koppen); markdown-vakjes "- [ ]" worden vervangen.
      const list = body.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/g, (_u, items: string) => {
        const lis = items.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_l, txt: string) => {
          n += 1;
          const tekst = txt.replace(/<input[^>]*type="checkbox"[^>]*>/g, '').trim();
          return `<li><input type="checkbox" id="cl-${n}" /><label for="cl-${n}">${tekst}</label></li>`;
        });
        return `<ul class="checklist__lijst">${lis}</ul>`;
      });
      if (!n) return _m;
      const button = opts.printLabel
        ? `<button type="button" class="checklist__print" data-print-checklist>${opts.printLabel}</button>`
        : '';
      return `<section class="checklist checklist--inline">${head}${button}${list}</section>`;
    },
  );

  // 3 + 4. Segmenten per tussenkop (H2/H3) voor processtappen en praktijkvoorbeelden.
  const segments = html.split(/(?=<h[23][\s>])/);
  const out: string[] = [];
  let inSteps = false;
  for (const seg of segments) {
    const h3 = seg.match(/^<h3>([\s\S]*?)<\/h3>([\s\S]*)$/);
    const step = h3 && strip(h3[1]).match(/^(?:Stap|Step|Adım)\s+(\d+)\s*[—–-]\s*(.+)$/i);
    if (step && h3) {
      if (!inSteps) out.push('<div class="stappen">');
      inSteps = true;
      out.push(
        `<div class="stap"><span class="stap__nr" aria-hidden="true">${step[1]}</span><div class="stap__inhoud"><h3><span class="visueel-verborgen">${opts.stapLabel ?? 'Stap'} ${step[1]}: </span>${step[2]}</h3>${h3[2]}</div></div>`,
      );
      continue;
    }
    if (inSteps) {
      out.push('</div>');
      inSteps = false;
    }
    if (h3 && /^(Praktijkvoorbeeld|Voorbeeld\b|Practical example|Example\b|Uygulama örneği|Örnek\b)/i.test(strip(h3[1]))) {
      // Staat er aan het eind van het voorbeeld een ingebed onderdeel (`[[...]]`) of een deelkop, dan komt dat ná het kader.
      const staart = seg.match(/(?:(?:<p>\s*\[\[[a-z0-9:-]+\]\]\s*<\/p>|<p class="artikeldeel">[\s\S]*?<\/p>)\s*)+$/);
      const kern = staart ? seg.slice(0, staart.index) : seg;
      out.push(`<div class="voorbeeld">${kern}</div>${staart ? staart[0] : ''}`);
      continue;
    }
    out.push(seg);
  }
  if (inSteps) out.push('</div>');
  return { html: out.join(''), toc };
}
