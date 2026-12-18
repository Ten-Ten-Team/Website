import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Projekt = CollectionEntry<'projekte'>;
export type Bild = Projekt['data']['titelbild'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const pfad = (p = '') => `${base}/${p.replace(/^\//, '')}`;

/** Slug ohne Sortierpräfix: "01-theater-konstanz" → "theater-konstanz" */
export const slugVon = (p: Projekt) => p.id.replace(/^\d+-/, '');
export const projektUrl = (p: Projekt) => pfad(`projekte/${slugVon(p)}/`);

/** Reihenfolge: Top Ten nach Rang, danach Jahr absteigend */
export async function alleProjekte() {
  const liste = await getCollection('projekte');
  return liste.sort((a, b) => {
    const ra = a.data.rang ?? 99, rb = b.data.rang ?? 99;
    return ra - rb || b.data.jahr - a.data.jahr || a.id.localeCompare(b.id);
  });
}

export async function topTen() {
  return (await alleProjekte()).filter((p) => p.data.rang);
}

export async function studio() {
  const e = await getEntry('studio', 'studio');
  if (!e) throw new Error('studio.json fehlt');
  return e.data;
}
