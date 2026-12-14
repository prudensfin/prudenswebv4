#!/usr/bin/env node
/**
 * Zet een lege Storyblok-space klaar voor de Prudens-website:
 *  1. maakt het bloktype "article" aan (schema uit storyblok/components.json)
 *  2. maakt de mappen kennisbank/nl, kennisbank/en en kennisbank/tr
 *  3. importeert de lokale artikelen uit src/content/kennisbank als concept
 *
 * Gebruik:
 *   STORYBLOK_SPACE_ID=123456 STORYBLOK_MANAGEMENT_TOKEN=xxx node scripts/storyblok-setup.mjs
 * Optioneel: STORYBLOK_REGION=us (standaard eu), --publish om de artikelen direct te publiceren.
 *
 * Het script slaat bestaande componenten, mappen en artikelen (zelfde slug) over.
 */
import { parse as parseYaml } from 'yaml';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const SPACE = process.env.STORYBLOK_SPACE_ID;
const TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;
const REGION = process.env.STORYBLOK_REGION ?? 'eu';
const PUBLISH = process.argv.includes('--publish');
const HOSTS = { eu: 'mapi.storyblok.com', us: 'api-us.storyblok.com', ap: 'api-ap.storyblok.com', ca: 'api-ca.storyblok.com', cn: 'app.storyblokchina.cn' };

if (!SPACE || !TOKEN) {
  console.error('Zet STORYBLOK_SPACE_ID en STORYBLOK_MANAGEMENT_TOKEN (persoonlijke toegangstoken).');
  process.exit(1);
}

const base = `https://${HOSTS[REGION] ?? HOSTS.eu}/v1/spaces/${SPACE}`;

async function api(method, url, body) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(base + url, {
      method,
      headers: { Authorization: TOKEN, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`${method} ${url}: ${res.status} ${await res.text()}`);
    return res.status === 204 ? null : res.json();
  }
  throw new Error(`${method} ${url}: te veel verzoeken`);
}

function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n\n?([\s\S]*)$/);
  if (!m) throw new Error('Geen frontmatter gevonden');
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

// 1. Component
const { components } = JSON.parse(await readFile('storyblok/components.json', 'utf8'));
const existing = (await api('GET', '/components')).components ?? [];
for (const component of components) {
  const found = existing.find((c) => c.name === component.name);
  if (found) {
    await api('PUT', `/components/${found.id}`, { component: { ...found, ...component } });
    console.log(`Component bijgewerkt: ${component.name}`);
  } else {
    await api('POST', '/components', { component });
    console.log(`Component aangemaakt: ${component.name}`);
  }
}

// 2. Mappen
async function findStory(fullSlug) {
  const res = await api('GET', `/stories?with_slug=${encodeURIComponent(fullSlug)}`);
  return res.stories?.[0];
}
async function ensureFolder(name, slug, parentId = 0) {
  const fullSlug = parentId ? `kennisbank/${slug}` : slug;
  const found = await findStory(fullSlug);
  if (found) return found.id;
  const res = await api('POST', '/stories', { story: { name, slug, is_folder: true, parent_id: parentId, default_root: 'article' } });
  console.log(`Map aangemaakt: ${fullSlug}`);
  return res.story.id;
}
const root = await ensureFolder('Kennisbank', 'kennisbank');
const folders = {
  nl: await ensureFolder('Nederlands', 'nl', root),
  en: await ensureFolder('English', 'en', root),
  tr: await ensureFolder('Türkçe', 'tr', root),
};

// 3. Artikelen
const dir = 'src/content/kennisbank';
for (const lang of Object.keys(folders)) {
  let files = [];
  try {
    files = (await readdir(path.join(dir, lang))).filter((f) => f.endsWith('.md'));
  } catch {
    continue;
  }
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    if (await findStory(`kennisbank/${lang}/${slug}`)) {
      console.log(`Bestaat al: kennisbank/${lang}/${slug}`);
      continue;
    }
    const { data, body } = parseFrontmatter(await readFile(path.join(dir, lang, file), 'utf8'));
    await api('POST', '/stories', {
      story: {
        name: data.title,
        slug,
        parent_id: folders[lang],
        content: {
          component: 'article',
          title: data.title,
          subtitle: data.subtitle ?? '',
          seo_title: data.seoTitle ?? '',
          checklist_title: data.checklistTitle ?? '',
          related: (data.related ?? []).join('\n'),
          checklist: (data.checklist ?? []).join('\n'),
          seo_description: data.seoDescription ?? '',
          translation_key: data.translationKey ?? '',
          sources: (data.sources ?? []).map((s) => [s.publisher, s.title, s.url].filter(Boolean).join(' | ')).join('\n'),
          topics: (data.topics ?? []).join(', '),
          related_categories: (data.relatedCategories ?? []).join(', '),
          description: data.description,
          summary: (data.summary ?? []).join('\n'),
          category_label: data.categoryLabel ?? '',
          disclaimer: data.disclaimer ?? '',
          date: `${data.date} 00:00`,
          updated: data.updated ? `${data.updated} 00:00` : '',
          category: data.category,
          services: data.services ?? [],
          sectors: data.sectors ?? [],
          author: data.author ?? 'Prudens',
          body,
        },
      },
      publish: PUBLISH ? 1 : undefined,
    });
    console.log(`Artikel geïmporteerd: kennisbank/${lang}/${slug}`);
  }
}
console.log('Klaar.');
