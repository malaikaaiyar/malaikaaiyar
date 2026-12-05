import { getCollection } from 'astro:content';
import { SUBSTACK } from '../data/site';

export type Entry = {
  n: number;
  title: string;
  href: string;
  date: Date;
  month: string; // YYYY-MM
  tags: string[];
  substack: boolean;
  description: string;
};

const ddmmyyyy = (s: string) => {
  const [d, m, y] = s.split('.');
  return new Date(`${y}-${m}-${d}T12:00:00Z`);
};
const monthOf = (d: Date) => d.toISOString().slice(0, 7);

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .trim();
const tag = (item: string, name: string) =>
  decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

// Substack posts, read from the RSS feed at build time.
// If the feed can't be reached the site still builds, just without them.
async function substackPosts() {
  try {
    const res = await fetch(`${SUBSTACK}/feed`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
      title: tag(item, 'title'),
      href: tag(item, 'link'),
      date: new Date(tag(item, 'pubDate')),
      tags: [] as string[],
      substack: true,
      description: '', // the feed's subtitle; left off on purpose
    }));
  } catch (e) {
    console.warn(`[entries] substack feed skipped: ${e}`);
    return [];
  }
}

// Posts on this site plus Substack, oldest = 1.
export async function getEntries(): Promise<Entry[]> {
  const files = import.meta.glob('../components/posts/*.astro');
  const local = await Promise.all(
    Object.entries(files).map(async ([path, load]) => {
      const mod = (await load()) as any;
      const slug = path.split('/').pop()!.replace('.astro', '').toLowerCase();
      return {
        title: mod.title ?? slug,
        href: `/posts/${slug}`,
        date: ddmmyyyy(mod.date),
        tags: mod.tags ?? [],
        substack: false,
        description: mod.description ?? '',
      };
    })
  );
  const md = (await getCollection('posts')).map((e) => ({
    title: e.data.title,
    href: `/posts/${e.id}`,
    date: ddmmyyyy(e.data.date),
    tags: e.data.tags,
    substack: false,
    description: e.data.description,
  }));

  return [...local, ...md, ...(await substackPosts())]
    .filter((p) => !isNaN(p.date.getTime()))
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map((p, i) => ({ ...p, n: i + 1, month: monthOf(p.date) }))
    .reverse();
}

export const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
export const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;

// Every month from `from` back to `to`, newest first.
export function monthsBetween(from: string, to: string): string[] {
  const out: string[] = [];
  let [y, m] = from.split('-').map(Number);
  const stop = to;
  while (true) {
    const ym = `${y}-${String(m).padStart(2, '0')}`;
    out.push(ym);
    if (ym <= stop) break;
    m -= 1;
    if (m === 0) { m = 12; y -= 1; }
  }
  return out;
}

export const nowMonth = () => monthOf(new Date());
