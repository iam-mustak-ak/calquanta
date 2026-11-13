import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve("apps/web/.next/server/app");
const rows = [];
async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name.endsWith(".html")) {
      const html = await fs.readFile(file, "utf8");
      const withoutScripts = html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
      const text = withoutScripts.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      const bytes = (s) => Buffer.byteLength(s);
      const sum = (re) => [...html.matchAll(re)].reduce((total, m) => total + bytes(m[0]), 0);
      rows.push({
        route: "/" + path.relative(root, file).replaceAll(path.sep, "/").replace(/\.html$/, "").replace(/^index$/, ""),
        htmlBytes: bytes(html), textBytes: bytes(text),
        textHtmlRatio: bytes(text) / bytes(html),
        inlineSvgBytes: sum(/<svg\b[^>]*>[\s\S]*?<\/svg>/g),
        inlineScriptBytes: sum(/<script\b[^>]*>[\s\S]*?<\/script>/g),
      });
    }
  }
}
await walk(root);
rows.sort((a, b) => a.route.localeCompare(b.route));
const output = process.argv[2];
if (output) {
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, JSON.stringify({ measuredAt: new Date().toISOString(), method: "Approximate text bytes divided by decompressed HTML bytes; not Semrush's proprietary parser. Closed details text is included; script/style/SVG content is excluded. Dynamic routes require a separate HTTP check.", pages: rows }, null, 2));
}
console.log(JSON.stringify({ pages: rows.length, htmlBytes: rows.reduce((s, r) => s + r.htmlBytes, 0), belowTenPercent: rows.filter((r) => r.textHtmlRatio <= 0.1).length }));
