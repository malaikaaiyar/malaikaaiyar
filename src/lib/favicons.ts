// Finds a site's favicon at build time by reading its <link rel="icon"> tags.
// Falls back to /favicon.ico, then to Google's favicon service.

const google = (host: string) => `https://www.google.com/s2/favicons?sz=64&domain=${host}`;

async function get(url: string, method = 'GET') {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 6000);
  try {
    return await fetch(url, { method, signal: ctrl.signal, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (malaikaaiyar.me build)' } });
  } finally {
    clearTimeout(t);
  }
}

export async function favicon(href: string): Promise<string> {
  const host = new URL(href).hostname;
  try {
    const res = await get(href);
    const html = await res.text();
    // Substack sites all share Substack's icon; the publication's own picture is og:image.
    if (/substack\.com$/.test(new URL(res.url).hostname)) {
      const og = html.match(/property=["']og:image["'][^>]*content=["']([^"']+)/i)?.[1];
      if (og) return og.replace(/&amp;/g, '&');
    }
    const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).filter((l) => /rel=["']?[^"'>]*icon/i.test(l));
    const attr = (l: string, a: string) => l.match(new RegExp(`${a}=["']([^"']+)["']`, 'i'))?.[1];
    // prefer svg, then the largest declared size
    const ranked = links
      .map((l) => ({ src: attr(l, 'href'), svg: /svg/i.test(l), size: Number(attr(l, 'sizes')?.split('x')[0]) || 0 }))
      .filter((l) => l.src)
      .sort((a, b) => Number(b.svg) - Number(a.svg) || b.size - a.size);
    if (ranked[0]) return new URL(ranked[0].src!.replace(/&amp;/g, '&'), res.url).href;
    const ico = new URL('/favicon.ico', res.url).href;
    if ((await get(ico, 'HEAD')).ok) return ico;
  } catch (e) {
    console.warn(`[favicons] ${host}: ${e}`);
  }
  return google(host);
}
