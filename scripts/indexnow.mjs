// Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver and others share submissions).
// Run after a deploy:
//   node scripts/indexnow.mjs                 → every URL in the live sitemap
//   node scripts/indexnow.mjs /tools/a /tools/b → only these paths
// The key file apps/web/public/<key>.txt must be live at https://www.calquanta.com/<key>.txt.
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "www.calquanta.com";
const ORIGIN = `https://${HOST}`;
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../apps/web/public");
const keyFile = readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (32 hex chars + .txt) in apps/web/public");
const key = keyFile.replace(/\.txt$/, "");

const live = await fetch(`${ORIGIN}/${keyFile}`).then((r) => (r.ok ? r.text() : ""));
if (live.trim() !== key) throw new Error(`Key file is not live at ${ORIGIN}/${keyFile}; deploy first.`);

let urls = process.argv.slice(2).map((p) => new URL(p, ORIGIN).href);
if (urls.length === 0) {
    const xml = await fetch(`${ORIGIN}/sitemap.xml`).then((r) => r.text());
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
if (urls.length === 0) throw new Error("No URLs to submit");

// IndexNow accepts up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
    const batch = urls.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList: batch }),
    });
    // 200 = accepted, 202 = accepted pending key validation.
    console.log(`IndexNow: ${batch.length} URLs → HTTP ${res.status} ${res.statusText}`);
    if (res.status >= 400) process.exitCode = 1;
}
