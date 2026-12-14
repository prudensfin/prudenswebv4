import { LANGS, allPageKeys, pathFor, articlePath, type Lang, type PageKey } from '../i18n';
import { getAllArticles, getUntranslatedFor, switcherPaths, translationPaths, type Article } from './articles';
import { REKENHULPEN, rekenhulpPathIn, type RekenhulpInfo } from './rekenhulpen/register';

export type RouteProps =
  | { kind: 'page'; lang: Lang; page: PageKey; alternates: Partial<Record<Lang, string>> }
  | { kind: 'article'; lang: Lang; article: Article; alternates: Partial<Record<Lang, string>>; switcher: Partial<Record<Lang, string>>; fallback?: boolean }
  | { kind: 'tool'; lang: Lang; rekenhulp: RekenhulpInfo; alternates: Partial<Record<Lang, string>>; switcher: Partial<Record<Lang, string>>; fallback?: boolean };

const toParam = (p: string) => (p === '/' ? undefined : p.replace(/^\//, ''));

/** Alle routes van de site: vaste pagina's in drie talen plus de kennisbankartikelen. */
export async function buildRoutes(): Promise<{ params: { path: string | undefined }; props: RouteProps }[]> {
  const pages = LANGS.flatMap((lang) =>
    allPageKeys().map((page) => {
      const alternates = Object.fromEntries(LANGS.map((l) => [l, pathFor(l, page)])) as Record<Lang, string>;
      return { params: { path: toParam(pathFor(lang, page)) }, props: { kind: 'page' as const, lang, page, alternates } };
    }),
  );
  const allArticles = await getAllArticles();
  const articles = allArticles.map((article) => ({
    params: { path: toParam(articlePath(article.lang, article.slug)) },
    props: {
      kind: 'article' as const,
      lang: article.lang,
      article,
      alternates: translationPaths(article, allArticles, articlePath),
      switcher: switcherPaths(article, allArticles),
    },
  }));
  // Artikelen die nog niet vertaald zijn, krijgen binnen de Engelse en Turkse versie een eigen pagina:
  // kop en menu in de gekozen taal, de tekst in de oorspronkelijke taal, met een melding (noindex).
  const fallbacks = (
    await Promise.all(
      (['en', 'tr'] as const).map(async (lang) =>
        (await getUntranslatedFor(lang))
          .map((article) => ({
            params: { path: toParam(articlePath(lang, article.slug)) },
            props: {
              kind: 'article' as const,
              lang,
              article,
              fallback: true,
              alternates: { [lang]: articlePath(lang, article.slug) },
              switcher: switcherPaths(article, allArticles),
            },
          })),
      ),
    )
  ).flat();
  // Hulpmiddelen: volledig drietalig, met hreflang tussen de taalversies.
  const tools = REKENHULPEN.flatMap((rekenhulp) => {
    const switcher = Object.fromEntries(LANGS.map((l) => [l, rekenhulpPathIn(l, rekenhulp)])) as Record<Lang, string>;
    return LANGS.map((lang) => ({
      params: { path: toParam(rekenhulpPathIn(lang, rekenhulp)) },
      props: {
        kind: 'tool' as const,
        lang,
        rekenhulp,
        fallback: false,
        alternates: switcher,
        switcher,
      },
    }));
  });
  return [...pages, ...articles, ...fallbacks, ...tools];
}

/** Zoekt de route bij een pad (voor on-demand rendering op de preview-omgeving). */
export async function findRoute(pathname: string): Promise<RouteProps | undefined> {
  const wanted = toParam(pathname.replace(/\/+$/, '') || '/');
  return (await buildRoutes()).find((r) => r.params.path === wanted)?.props;
}
