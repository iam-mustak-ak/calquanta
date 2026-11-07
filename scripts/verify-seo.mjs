import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.join(root, "apps/web/.next/server/app");
const origin = process.env.SEO_TEST_ORIGIN;
const production = "https://www.calquanta.com";
const intents = JSON.parse(
  await fs.readFile(
    path.join(root, "apps/web/data/tool-search-intent.json"),
    "utf8",
  ),
);
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');
const attrs = (s) =>
  Object.fromEntries(
    [...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]),
  );
const metadata = (html) => ({
  title: decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? ""),
  canonical: [...html.matchAll(/<link\b[^>]*>/g)]
    .map((m) => attrs(m[0]))
    .find((m) => m.rel === "canonical")?.href,
  description: [...html.matchAll(/<meta\b[^>]*>/g)]
    .map((m) => attrs(m[0]))
    .find((m) => m.name === "description")?.content,
});
const errors = [];
let checked = 0;
const test = (label, run) => {
  try {
    run();
  } catch (e) {
    errors.push(`${label}: ${e.message}`);
  }
};
async function walk(dir) {
  const files = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory())
      files.push(...(await walk(path.join(dir, entry.name))));
    else if (entry.name.endsWith(".html"))
      files.push(path.join(dir, entry.name));
  }
  return files;
}
const expected = JSON.parse(
  await fs.readFile(path.join(root, "docs/seo-audit/crawl.json"), "utf8"),
);
const baseline = expected.results.filter(
  (r) => r.status === 200 && r.title && !r.url.endsWith("/bookmarks"),
);
const newGuides = JSON.parse(
  await fs.readFile(path.join(root, "apps/web/data/new-guides.json"), "utf8"),
);
const pages = [
  ...baseline,
  ...newGuides.map((post) => ({
    url: `${production}/blog/${post.slug}`,
    canonical: `${production}/blog/${post.slug}`,
  })),
];
const htmlByPath = new Map();
for (const file of await walk(app)) {
  const route =
    "/" +
    path
      .relative(app, file)
      .replaceAll(path.sep, "/")
      .replace(/\.html$/, "")
      .replace(/^index$/, "");
  htmlByPath.set(
    route.replace(/\/$/, "") || "/",
    await fs.readFile(file, "utf8"),
  );
}
if (origin) {
  const response = await fetch(`${origin}/tools`);
  assert.equal(response.status, 200);
  htmlByPath.set("/tools", await response.text());
}
for (const before of pages) {
  const route = new URL(before.url).pathname.replace(/\/$/, "") || "/";
  const html = htmlByPath.get(route);
  test(route, () => {
    assert.ok(
      html,
      "Missing built HTML; for dynamic /tools provide SEO_TEST_ORIGIN with a running production server",
    );
    const meta = metadata(html);
    assert.equal(
      meta.canonical?.replace(/\/$/, ""),
      before.canonical.replace(/\/$/, ""),
      "Existing canonical changed",
    );
    assert.ok(meta.title && meta.description, "Missing title or description");
    const toolSlug = /^\/tools\/([^/]+)$/.exec(route)?.[1];
    if (toolSlug) {
      const intent = intents[toolSlug];
      assert.ok(intent, "Missing search-intent profile");
      assert.equal(
        meta.title,
        `${intent.title} | CalQuanta`,
        "Tool title differs from the approved intent",
      );
      assert.equal(
        meta.description,
        intent.description,
        "Tool description differs from the approved intent",
      );
      assert.ok(
        decode(html).includes(intent.question),
        "Task-specific question missing from visible page markup",
      );
      assert.ok(
        html.includes('id="calculator"') && html.includes('href="#calculator"'),
        "Missing return-to-tool navigation",
      );
    }
    assert.equal(
      (meta.title.match(/CalQuanta/g) ?? []).length,
      1,
      "Brand should appear once in the title",
    );
    assert.equal(
      (html.match(/<h1\b/g) ?? []).length,
      1,
      "Expected one primary heading",
    );
    assert.ok(!html.includes('content="noindex'), "Unexpected noindex");
    const scripts = [
      ...html.matchAll(
        /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
      ),
    ].map((m) => JSON.parse(m[1]));
    const applications = scripts.filter((s) =>
      ["SoftwareApplication", "WebApplication"].includes(s["@type"]),
    );
    if (route.startsWith("/tools/"))
      assert.equal(
        applications.length,
        1,
        "Duplicate or missing application entity",
      );
    assert.ok(
      !html.includes('href="/tools/retirement-401k-calculator"'),
      "Broken retirement link",
    );
    assert.ok(
      scripts.every(
        (s) => !s.datePublished || /^\d{4}-\d{2}-\d{2}$/.test(s.datePublished),
      ),
      "Publication date should be a stable date",
    );
    checked++;
  });
}
const directory = htmlByPath.get("/tools") ?? "";
for (const post of newGuides) {
  test(`New guide ${post.slug}`, () => {
    const route = `/blog/${post.slug}`;
    const html = htmlByPath.get(route) ?? "";
    assert.equal(metadata(html).description, post.description);
    assert.ok(html.includes('"@type":"BlogPosting"'));
    assert.ok(html.includes(`"datePublished":"${post.date}"`));
    assert.ok(
      htmlByPath.get("/blog")?.includes(`href="${route}"`),
      "New guide missing from blog index",
    );
    assert.ok(
      [...htmlByPath.entries()].some(
        ([path, page]) =>
          path.startsWith("/tools/") && page.includes(`href="${route}"`),
      ),
      "New guide missing from calculator pages",
    );
    assert.ok(html.includes("<table"), "Expected a worked-example table");
  });
}
test("Server directory", () => {
  assert.ok(!directory.includes("BAILOUT_TO_CLIENT_SIDE_RENDERING"));
  for (const before of baseline.filter((r) =>
    /^\/tools\/[^/]+$/.test(new URL(r.url).pathname),
  )) {
    assert.ok(
      directory.includes(`href="${new URL(before.url).pathname}"`),
      `Missing directory anchor ${before.url}`,
    );
  }
});
test("State example", () =>
  assert.ok(
    htmlByPath
      .get("/tools/mortgage-calculator/connecticut")
      ?.replace(/<!--[\s\S]*?-->/g, "")
      .includes("Worked mortgage example for Connecticut"),
  ));
test("Password HTML", () =>
  assert.ok(
    htmlByPath
      .get("/tools/password-generator")
      ?.includes("create fresh passwords in your browser"),
  ));
if (origin) {
  const response = await fetch(`${origin}/sitemap.xml`);
  const sitemap = await response.text();
  test("Sitemap URL preservation", () => {
    assert.equal(response.status, 200);
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
      decode(m[1]),
    );
    assert.deepEqual([...urls].sort(), pages.map((r) => r.url).sort());
    assert.ok(
      !sitemap.includes(
        "<lastmod>" + new Date().toISOString().slice(0, 10) + "T",
      ),
      "Build timestamp used as lastmod",
    );
  });
  const filtered = await (await fetch(`${origin}/tools?q=mortgage`)).text();
  test("Server search", () => {
    assert.ok(filtered.includes('href="/tools/mortgage-calculator"'));
    assert.ok(!filtered.includes('href="/tools/cron-job-scheduler"'));
    assert.equal(metadata(filtered).canonical, `${production}/tools`);
  });
  const aliasSearch = await (
    await fetch(`${origin}/tools?q=take-home%20pay`)
  ).text();
  test("Search by task phrase", () => {
    assert.ok(aliasSearch.includes('href="/tools/salary-calculator"'));
    assert.ok(!aliasSearch.includes('href="/tools/cron-job-scheduler"'));
    assert.equal(metadata(aliasSearch).canonical, `${production}/tools`);
  });
  const missing = await fetch(`${origin}/seo-verification-missing-page`);
  test("404 status", () => assert.equal(missing.status, 404));
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `SEO checks passed for ${checked} existing and added sitemap pages, directory links, schema, titles, headings, dates, and canonical preservation.`,
  );
