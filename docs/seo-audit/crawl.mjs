import fs from 'node:fs/promises';

const base = 'https://www.calquanta.com';
const out = new URL('./', import.meta.url);
await fs.mkdir(out, { recursive: true });
const clean = s => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(m => [m[1], m[2]]));
async function get(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
  return { r, html: await r.text() };
}
const { html: sitemap } = await get(`${base}/sitemap.xml`);
await fs.writeFile(new URL('sitemap.xml', out), sitemap);
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const extras = [`${base}/bookmarks`, `${base}/seo-audit-nonexistent-page`, `${base}/og-image.png`];
const queue = [...new Set([...urls, ...extras])];
const results = [];
await Promise.all(Array.from({ length: 5 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    try {
      const { r, html } = await get(url);
      const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map(m => attrs(m[0]));
      const links = [...html.matchAll(/<link\b[^>]*>/g)].map(m => attrs(m[0]));
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
      const text = clean(main.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g, ''));
      const row = {
        url, finalUrl: r.url, status: r.status, redirected: r.redirected,
        xRobotsTag: r.headers.get('x-robots-tag'), bytes: Buffer.byteLength(html),
        title: clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? ''),
        description: metas.find(m => m.name === 'description')?.content ?? '',
        robots: metas.filter(m => ['robots', 'googlebot'].includes(m.name)).map(m => `${m.name}: ${m.content}`),
        canonical: links.find(l => l.rel === 'canonical')?.href ?? '',
        h1: [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(m => clean(m[1])),
        mainWordCount: text.split(/\s+/).filter(Boolean).length,
        mainText: text,
        internalLinks: [...new Set([...html.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(m => m[1]).filter(h => h.startsWith('/') || h.startsWith(base)))],
        schemaTypes: [...html.matchAll(/"@type":"([^"]+)"/g)].map(m => m[1]),
      };
      results.push(row);
    } catch(e) { results.push({ url, error: String(e) }); }
  }
}));
results.sort((a,b) => a.url.localeCompare(b.url));
await fs.writeFile(new URL('crawl.json', out), JSON.stringify({ checkedAt: new Date().toISOString(), sitemapCount: urls.length, results }, null, 2));
const pages = results.filter(r => urls.includes(r.url));
console.log(JSON.stringify({ sitemapCount: urls.length, crawled: pages.length, errors: pages.filter(r => r.error), non200: pages.filter(r => r.status !== 200).map(r => ({url:r.url,status:r.status})), redirects: pages.filter(r => r.redirected).map(r=>r.url), canonicalMismatch: pages.filter(r => r.canonical !== r.url).map(r=>({url:r.url,canonical:r.canonical})), noindex: pages.filter(r=>r.robots?.some(v=>v.includes('noindex'))).map(r=>r.url), h1CountOtherThanOne:pages.filter(r=>r.h1?.length!==1).length, repeatedBrand:pages.filter(r=>(r.title?.match(/CalQuanta/g)||[]).length>1).length, titleOver65:pages.filter(r=>r.title?.length>65).length, extras:results.filter(r=>extras.includes(r.url)).map(r=>({url:r.url,status:r.status,robots:r.robots})) }, null, 2));
