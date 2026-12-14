# Prudens-website: werkafspraken

- Stack: Astro 7 (statisch) + Vercel-adapter, Storyblok voor de kennisbank (`src/lib/articles.ts` valt terug op `src/content/kennisbank` zonder token).
- Eén route voor alles: `src/pages/[...path].astro` + `src/lib/routes.ts`; teksten en URL-segmenten per taal in `src/i18n/{nl,en,tr}.ts`.
- Taal op de site: u-vorm. Merk = "Prudens"; "Prudens Financials" alleen in footer, contact en juridische pagina's.
- Gebruik nooit het woord "accountant(skantoor)" voor Prudens; de deskundigheid heet "accountancy & tax". Geen titels, geen klantnamen, geen prijzen, geen audit/controle, geen financieringsaanvragen.
- Sectoren nooit als afbakening presenteren; geen opdringerige kennismakings-CTA's.
- Elk artikel toont de datum bovenaan; te controleren bedragen markeren met `<mark class="te-controleren">controleren</mark>`.
- Controleer met `npm run check` en `npm run build`.
