import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import topTenListe from '../content/top-ten.json';

export type Projekt = CollectionEntry<'projekte'>;
export type Bild = Projekt['data']['titelbild'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const pfad = (p = '') => `${base}/${p.replace(/^\//, '')}`;

/** Slug ohne Sortierpräfix: "01-theater-konstanz" → "theater-konstanz" */
export const slugVon = (p: Projekt) => p.id.replace(/^\d+-/, '');
export const projektUrl = (p: Projekt) => pfad(`projekte/${slugVon(p)}/`);

/** Rang 1–10 je Slug, aus der händischen Auswahl in src/content/top-ten.json */
const raenge = new Map<string, number>(topTenListe.map((slug, i) => [slug, i + 1]));
export const rangVon = (p: Projekt) => raenge.get(slugVon(p));

/** Reihenfolge: Top Ten nach Rang, danach Jahr absteigend */
export async function alleProjekte() {
  const liste = await getCollection('projekte');
  return liste.sort((a, b) => {
    const ra = rangVon(a) ?? 99, rb = rangVon(b) ?? 99;
    return ra - rb || b.data.jahr - a.data.jahr || a.id.localeCompare(b.id);
  });
}

/** Die 10 händisch ausgewählten Case Studies, in Rang-Reihenfolge */
export async function topTen() {
  if (topTenListe.length > 10) throw new Error('top-ten.json: höchstens 10 Einträge');
  const alle = await getCollection('projekte');
  return topTenListe.map((slug) => {
    const p = alle.find((x) => slugVon(x) === slug);
    if (!p) throw new Error(`top-ten.json: Projekt „${slug}“ gibt es nicht`);
    if (p.data.typ !== 'case-study') throw new Error(`top-ten.json: „${slug}“ ist keine Case Study`);
    return p;
  });
}

export type PoolBild = Bild & { projekt: string; url: string; rang?: number; label: string };

/** Alle Bilder der Website (Titelbild + Projektbilder) für Top Tausend */
export async function bildpool(): Promise<PoolBild[]> {
  return (await getCollection('projekte')).flatMap((p) =>
    [p.data.titelbild, ...p.data.bilder].map((b) => ({
      ...b,
      projekt: slugVon(p),
      url: projektUrl(p),
      rang: rangVon(p),
      label: `${p.data.headline} – ${p.data.auftraggeber}`,
    })),
  );
}

export async function studio() {
  const e = await getEntry('studio', 'studio');
  if (!e) throw new Error('studio.json fehlt');
  return e.data;
}
