# Website Prudens

De website van Prudens (www.prudens.nl), gebouwd met [Astro](https://astro.build), met [Storyblok](https://www.storyblok.com) als CMS voor de kennisbank en hosting op [Vercel](https://vercel.com).

- Drie talen: Nederlands op `/`, Engels op `/en/`, Turks op `/tr/`, elk met eigen URL's en hreflang-koppelingen.
- Statische site (snel, veilig); alleen het contactformulier draait als serverfunctie.
- Huisstijl uit het logo: petrolgroen `#0D5C5D`, zeegroen `#6BC2BC`, Cormorant Garamond en Nunito Sans (zelf gehost, geen Google-verzoeken).

## Lokaal draaien

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # productiebuild
npm run check    # typecontrole
```

Zonder `.env` werkt alles, behalve het versturen van het contactformulier. Kopieer `.env.example` naar `.env` om Storyblok of Resend te koppelen.

## Waar staat wat?

| Wat | Waar |
| --- | --- |
| Paginateksten NL / EN / TR (diensten, sectoren, over, contact, juridisch) | `src/i18n/nl.ts`, `en.ts`, `tr.ts` |
| URL's per taal | `segments` en `slug` in dezelfde bestanden |
| Bedrijfsgegevens (adres, telefoon, KvK, btw) | `src/config/site.ts` |
| Sfeerbeelden | `src/config/site.ts` (`images`), bestanden in `public/` |
| Kennisbankartikelen (lokaal) | `src/content/kennisbank/<taal>/<slug>.md` |
| Kennisbankartikelen (CMS) | Storyblok, map `kennisbank/<taal>/` |
| Logo's en favicon | `public/brand/`, `public/favicon.svg` |
| Opmaak | `src/styles/global.css` en de `<style>` in elk component |
| Contactformulier (server) | `src/pages/api/contact.ts` |

## Nog in te vullen vóór lancering

- [x] Adres, telefoon, e-mail en KvK-nummer in `src/config/site.ts` (btw-nummer wordt niet getoond)
- [ ] Sfeerbeelden kiezen (haven, schip, magazijn, werkplek) en een teamfoto; zonder foto toont de site een rustig vlak in huisstijl
- [ ] Bedragen met het gele label **controleren** in de artikelen nakijken (zoek op `te-controleren`)
- [ ] Turkse teksten laten nakijken (`src/i18n/tr.ts`)
- [ ] Privacyverklaring en disclaimer laten controleren; algemene voorwaarden als pdf toevoegen
- [ ] Teksten van de acht sectorpagina's naast B2B goedkeuren (concept)
- [ ] Contactformulier koppelen (zie hieronder)

## Hosting op Vercel

1. Vercel → **Add New › Project** → importeer de GitHub-repository `prudens-website`. Vercel herkent Astro automatisch; er zijn geen extra instellingen nodig.
2. Voeg onder **Settings › Environment Variables** de variabelen uit `.env.example` toe (alleen voor Production).
3. Koppel onder **Settings › Domains** `www.prudens.nl` (en laat `prudens.nl` doorsturen naar www).

Elke push naar `main` zet de site live; elke andere branch krijgt een eigen preview-URL.

### Contactformulier

Het formulier verstuurt via [Resend](https://resend.com) (gratis tot 3.000 mails per maand). Maak een account, verifieer het domein prudens.nl en zet in Vercel:

- `RESEND_API_KEY` – API-sleutel van Resend
- `CONTACT_TO` – ontvanger(s), komma-gescheiden
- `CONTACT_FROM` – afzender op het geverifieerde domein, bijvoorbeeld `Prudens website <website@prudens.nl>`

## Storyblok koppelen

De kennisbank kan volledig vanuit Storyblok worden beheerd. Zolang er geen token is ingesteld, gebruikt de site de lokale artikelen.

1. Maak een Storyblok-space aan (regio EU).
2. Maak een **persoonlijke toegangstoken** (My account › Personal access tokens) en noteer het space-ID.
3. Zet het artikeltype, de mappen en de huidige artikelen klaar:

   ```bash
   STORYBLOK_SPACE_ID=123456 STORYBLOK_MANAGEMENT_TOKEN=... npm run storyblok:setup
   ```

   Voeg `-- --publish` toe om de artikelen direct te publiceren.
4. Kopieer in Storyblok onder **Settings › Access Tokens** een *Public*-token en zet die in Vercel als `STORYBLOK_TOKEN` (Production).
5. Automatisch publiceren: maak in Vercel een **Deploy Hook** (Settings › Git) en zet die URL in Storyblok onder **Settings › Webhooks** bij "Story published / unpublished". Na publiceren staat het artikel binnen een minuut online.

### Visual Editor (voorbeeldweergave)

Voor de voorbeeldweergave in Storyblok gebruik je een tweede Vercel-project op dezelfde repository, met:

- `STORYBLOK_TOKEN` = de *Preview*-token
- `STORYBLOK_PREVIEW` = `true` (pagina's renderen dan op aanvraag, met conceptversies)

Zet in Storyblok onder **Settings › Visual Editor** de URL van dat project als standaardomgeving, en geef de mappen een *real path*: `kennisbank/nl` → `/kennisbank/`, `kennisbank/en` → `/en/knowledge/`, `kennisbank/tr` → `/tr/bilgi-bankasi/`. De pagina ververst na elke keer opslaan.

### Een artikel schrijven

Velden: titel, *in het kort* (drie zinnen), publicatiedatum, eventueel *laatst bijgewerkt*, onderwerp, diensten en sectoren waarbij het artikel moet verschijnen, auteur en de tekst (markdown, tussenkoppen met `##`). De datum staat altijd bovenaan het artikel. Een Nederlands artikel komt in `kennisbank/nl`, een Engels in `kennisbank/en`; Engelse en Turkse bezoekers zien ook de Nederlandse artikelen, met een taallabel.
