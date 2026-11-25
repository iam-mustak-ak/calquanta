import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";

const before = JSON.parse(await fs.readFile("docs/seo/html-payload-before.json", "utf8"));
const after = JSON.parse(await fs.readFile("docs/seo/html-payload-after.json", "utf8"));
const current = new Map(after.pages.map((row) => [row.route, row]));
let originalBytes = 0;
let currentBytes = 0;
for (const old of before.pages) {
  const row = current.get(old.route);
  assert.ok(row, `Page missing after optimization: ${old.route}`);
  originalBytes += old.htmlBytes;
  currentBytes += row.htmlBytes;
  // Content must not disappear to improve a byte-ratio score.
  assert.ok(row.textBytes >= old.textBytes * 0.97, `Readable text regressed: ${old.route}`);
}
assert.ok(currentBytes < originalBytes * 0.95, "Expected at least a 5% total HTML reduction");

const sprite = await fs.readFile("apps/web/public/icons/content.svg", "utf8");
const ids = new Set([...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((m) => m[1]));
let checkedReferences = 0;
let faqPages = 0;
for (const row of after.pages) {
  const file = path.join("apps/web/.next/server/app", row.route === "/" ? "index.html" : `${row.route.slice(1)}.html`);
  let html;
  try {
    html = await fs.readFile(file, "utf8");
  } catch (error) {
    // Dynamic routes (/tools, and /blog since its server-side topic and search filters) have no prerendered file.
    const origin = process.env.SEO_TEST_ORIGIN;
    assert.ok(origin, `No prerendered HTML for dynamic route ${row.route}; set SEO_TEST_ORIGIN to a running production server`);
    html = await (await fetch(`${origin}${row.route}`)).text();
  }
  // Ignore React's serialized copy; check the real response DOM markup.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  for (const match of markup.matchAll(/<use href="\/icons\/content\.svg#([^"]+)"/g)) {
    assert.ok(ids.has(match[1]), `Missing sprite symbol ${match[1]} on ${row.route}`);
    checkedReferences++;
  }
  const disclosures = [...markup.matchAll(/<details\b[^>]*class="content-faq-item[^>]*>([\s\S]*?)<\/details>/g)];
  if (disclosures.length) {
    faqPages++;
    for (const [, content] of disclosures) {
      assert.match(content, /<summary\b[^>]*>[\s\S]+?<\/summary>/);
      const answer = content.replace(/<summary\b[^>]*>[\s\S]*?<\/summary>/, "").replace(/<[^>]+>/g, "").trim();
      assert.ok(answer.length > 20, `Missing server-rendered FAQ answer on ${row.route}`);
    }
  }
}
assert.ok(checkedReferences > 100, "Expected shared sprite use across server templates");
assert.ok(faqPages >= 80, "Expected native FAQ content on calculator and state pages");
console.log(`HTML checks passed: ${(100 * (1 - currentBytes / originalBytes)).toFixed(1)}% fewer HTML bytes across ${before.pages.length} routes; ${checkedReferences} sprite references resolve; native FAQ answers verified on ${faqPages} pages.`);
