# CalQuanta — Phase 6 Report: Technical SEO

**Status:** Phase 6 is complete and waiting for approval. Nothing is committed.
- **URLs:** no indexed URL was added, removed or redirected. The sitemap still lists the same 163 URLs.
- **Calculators:** formulas and functionality are unchanged.

**How it was tested:** every result below comes from a production build (`next start`) crawled by the audit scripts listed in §11. Google's own tools (Rich Results Test, URL Inspection) can only check deployed pages, so those runs are listed as tasks in §12. I don't claim them here.

---

## 1. Initial technical SEO findings

**What was audited**
- All 163 sitemap URLs.
- 14 extra probes: noindex routes, 404s, filter and search parameters, trailing slashes, uppercase paths, UTM parameters.
- robots.txt, sitemap XML, the live domain redirects, response headers, structured data, social metadata, the heading outline, images, internal links and crawl depth.

**Already in good shape**
- Every sitemap URL returns 200.
- Every page has a self-referencing absolute canonical, and `og:url` matches it.
- No duplicate titles or descriptions.
- Every page has exactly one H1.
- All 181 internal link targets resolve, with none redirecting.
- No `<img>` elements: icons are an SVG sprite, so there's no alt-text or dimension debt.
- Content is server-rendered, with no client-side rendering bailout.
- Trailing slashes 308-redirect to the slash-less URL.
- Unknown routes return a real 404.
- `/bookmarks` is `noindex, follow`.
- `/design-system` returns 404 in production.
- UTM and other parameters canonicalise to the clean URL.
- On the live domain, every variant ends at `https://www.calquanta.com` (see §8).

**Issues found, by priority**

| Priority | Issue | Where |
|---|---|---|
| **Critical** | The site-wide social image `/og-image.png` was a **200×512 portrait** image, but every page declared it as 1200×630 | `public/og-image.png`, all pages |
| **High** | **108 of 163 pages had no `og:image`, and 51 had no `twitter:image`.** Next.js merges metadata shallowly, so any page that defines `openGraph` without `images` drops the inherited image. Affected: all 45 articles, the 51 state mortgage pages, `/tools`, `/blog` and all trust pages | Page metadata |
| **High** | Organization structured data and the `authors`, `creator` and `publisher` meta named **"CalQuanta Systems Inc."**, a legal entity not supported by any evidence. The Organization logo was `/favicon.ico`, a format Google doesn't accept for logos | `app/layout.tsx` |
| **High** | The FIFA article's **FAQPage markup listed 3 questions that don't appear on the page**, which breaks Google's structured-data guidelines | FIFA article |
| Medium | **70 pages skipped heading levels** (H1→H3/H4, H2→H4): 18 calculators and all 51 state pages | Calculator components |
| Medium | The homepage emitted **two WebSite nodes** (the layout's, plus a second one in the page to add the SearchAction) | `app/page.tsx` |
| Medium | **The 404 page had a bogus canonical** (`https://www.calquanta.com/_not-found`, inherited from the root's `canonical: "./"`) and **two robots meta tags** | `app/not-found.tsx` |
| Medium | **Internal search results** (`/tools?q=`, `/blog?q=`) were `index, follow`. They canonicalised to the base page, but search-result pages shouldn't be indexable | `/tools`, `/blog` |
| Low | Sitemap: `changefreq` "daily" on every calculator, and `priority` values. Google ignores both and they didn't describe reality. `lastmod` only on articles, even though the trust pages have known update dates | `app/sitemap.ts` |
| Low | `twitter:creator "@CalQuanta"` on 55 pages: an unverified account | `app/layout.tsx` |
| Low | 85 titles run 61–87 characters including " \| CalQuanta" | Mostly calculators and states. **Not changed:** calculator titles are the approved search-intent titles enforced by `test:seo` |
| Low | `http://calquanta.com` reaches the final URL in **2 hops** (http → https non-www → https www) | Hosting (§8) |
| Info | `public/ads.txt` declares an AdSense publisher ID while the site shows no ads (Phase 5 privacy policy) | Owner decision |
| Info | 3 unused images in `public/images` (`investment.jpg`, `loan.jpg`, `mortgage.jpg`) | Harmless; not linked |

## 2. Critical and high-priority issues: what was done

| Issue | Fix | Result |
|---|---|---|
| Wrong social image | `public/og-image.png` removed. **The same URL** `/og-image.png` is now a static route, `app/og-image.png/route.tsx`, rendering a 1200×630 card with `next/og` (`lib/brand-image.tsx`: logo mark, "CalQuanta", "Free online calculators with the formulas shown", the six categories, no claims). Existing links and caches keep working | Served image measured **1200×630** PNG (53.7 KB), statically pre-rendered |
| Missing og/twitter images | New `SOCIAL_IMAGE` constant in `data/seo.ts`, inserted into every `openGraph` and `twitter` metadata block without images: 52 blocks in 51 files (45 articles, the state page template, `/tools`, `/blog`, the trust pages). Page titles and descriptions untouched | `og:image` **163/163**, `twitter:image` **163/163** (was 55 and 112) |
| Invented entity and logo | Organization name → "CalQuanta". `authors`/`creator`/`publisher` → "CalQuanta". Logo → `https://www.calquanta.com/logo.png`, a new static 512×512 PNG route (`app/logo.png/route.tsx`). WebSite now references the publisher and declares `inLanguage` | Logo measured **512×512** PNG |
| Mismatched FAQ schema | FAQPage removed from the FIFA article. Visible content unchanged; the article remains flagged for your decision (Phase 5, §10) | 0 FAQPage nodes; 0 schema problems |

## 3. Sitemap changes (`apps/web/app/sitemap.ts`)

- **URLs:** the same 163, in the same order: homepage, directory, blog, trust pages, 57 calculators, 45 articles and 51 state mortgage pages.
- **Excluded:** `/bookmarks` (noindex), `/design-system` (404 in production), query views and redirects.
- **`lastmod` only where a real date exists (53 URLs):**
  - the 45 articles (`updatedAt` or `date`);
  - the 7 trust pages rewritten or created on 2026-11-25;
  - `/blog`, using its newest article's date.
- **No invented dates:** calculators, state pages, the homepage and `/tools` have no reliable content date, so they deliberately carry no `lastmod`. There are no build timestamps; `test:seo` checks this.
- **Removed:** `changefreq` and `priority`.
- **No sitemap index needed:** 163 URLs is far below the 50,000-URL limit.
- **Validation:** parsed as strict XML by .NET: `urlset` in the 0.9 namespace, 163 `<url>`, every `loc` absolute `https://www.calquanta.com…`, served as `application/xml`.

## 4. robots.txt (`apps/web/app/robots.ts`)

**Reviewed; no change needed.**
- Served as `User-Agent: * / Allow: / / Disallow: /api/ / Sitemap: https://www.calquanta.com/sitemap.xml`.
- CSS, JS and `_next/static` are not blocked.
- The whole site is not blocked.
- The sitemap URL is correct.

**Deliberately not added:**
- **`/bookmarks`**, because it must stay crawlable for its `noindex` to be seen.
- **Search parameters**, which are handled with `noindex` instead (§9), per the brief's rule not to use robots.txt in place of noindex.

`/api/` matches no current route, but it's harmless, so it was left alone.

## 5. Canonical improvements

| Scope | Result |
|---|---|
| Indexable pages | All 163 sitemap pages have a self-referencing canonical on `https://www.calquanta.com` with no trailing slash; `og:url` equals the canonical on all 163 |
| 404 responses | `app/not-found.tsx` sets `alternates: { canonical: null }`, so 404s no longer claim `/_not-found` as canonical |
| Filtered views | `/tools?sector=…` → `/tools`; `/blog?topic=…` → `/blog` (unchanged, verified) |
| Search views | `/tools?q=…` → `/tools`, now also `noindex` (§9) |
| Tracking parameters | `?utm_source=…` → the clean URL |
| State pages | Each `/tools/mortgage-calculator/<state>` keeps its own canonical. None point to the main mortgage page or the homepage |

**Host and protocol:** www, https and no trailing slash are enforced by redirects (§8).

## 6. Metadata improvements

- **Social images:** 1200×630 `og:image` and `twitter:image` on every indexable page (§2).
- **Twitter handle:** the unverified `twitter:creator "@CalQuanta"` was removed; it's now on 0 pages. Add it back once you've confirmed you own the handle.
- **Attribution:** `authors`/`creator`/`publisher` now say "CalQuanta" instead of the unsupported "CalQuanta Systems Inc.".
- **404 page:** one `noindex` robots tag (from Next.js) instead of two, and no canonical.
- **Heading hierarchy:**
  - The 18 affected calculator components now title their panels at H2 under the page H1. Two headings that sit inside a result card stay H3 ("Operation Context" in the date calculator, "Formula Used" in speed).
  - Two content sections (Roth IRA, Ideal Weight) had H4 directly under H2; these are now H3.
  - Sizes come from explicit classes, so the pages look the same. Verified on `/tools/mortgage-calculator`, whose panel headings render at their previous 14, 16 and 18px.
  - Heading skips: **70 pages → 0**.
- **Unchanged and already correct:** titles and descriptions (0 duplicates), one H1 per page, Open Graph title, description and type (`article` on the 45 articles, `website` elsewhere).
- **Title length:** 85 titles are over 60 characters including the brand suffix. Calculator titles are the approved intent titles enforced by `test:seo`, so they weren't changed. Search engines truncate by pixel width, so this is cosmetic.

## 7. Structured data changes

**What each page type carries**

| Page type | Types | Notes |
|---|---|---|
| All pages | `WebSite` + `Organization` (one `@graph` in `app/layout.tsx`) | `WebSite` now carries the site SearchAction (`/tools?q={search_term_string}`) and `publisher` → `#organization`. `Organization`: name "CalQuanta", 512×512 PNG `ImageObject` logo |
| Homepage | — | Its separate `WebSite` block was removed; it was a duplicate (§2) |
| 57 calculators + 51 state pages | `WebPage` + `BreadcrumbList` | Unchanged. No `SoftwareApplication`/`WebApplication`: none of these pages can supply the rating or offer properties those rich results need without inventing them, and `test:seo` enforces their absence |
| 45 articles | `BlogPosting` + `BreadcrumbList` | From Phase 5: headline, image, real dates, author "CalQuanta Team" |
| `/blog`, `/tools` | `CollectionPage` + `ItemList` | — |
| Trust pages | `BreadcrumbList` | — |

**Removed:** the mismatched FAQPage on the FIFA article.

**Local validation** (`p6-schema.mjs`, 163 pages)
- Every node parsed as valid JSON.
- No duplicate `@id`.
- No Rating, Review, Offer, Product or SoftwareApplication markup.
- WebSite and Organization have a name and absolute URL; the logo is not `.ico`.
- BreadcrumbList: at least 2 items, sequential positions, absolute item URLs, and the last item equals the page.
- BlogPosting:
  - headline ≤ 110 characters, with an image;
  - ISO dates, with `dateModified` ≥ `datePublished`;
  - author "CalQuanta Team";
  - `datePublished` visible on the page.

**Result:** 0 problems. One reported item is a false positive: my checker flags the word "Review" in the *Content Review Policy* breadcrumb name.

**Type counts:** WebSite 163, Organization 163, BreadcrumbList 160, WebPage 108, BlogPosting 45, CollectionPage 2.

Google Rich Results Test and validator.schema.org runs are listed for after deployment (§12).

## 8. Redirect changes

**No redirects were added, removed or changed in code.** `next.config.mjs` has none.

**Verified behaviour**
- Locally: `/tools/bmi-calculator/` and `/blog/` → 308 to the slash-less URL.
- Live domain:
  - `http://www.calquanta.com` → 308 → `https://www.calquanta.com`.
  - `https://calquanta.com` → 308 → `https://www.calquanta.com`.
  - `http://calquanta.com` → 308 → `https://calquanta.com` → 308 → `https://www.calquanta.com`. This is a **2-hop chain**, but it is permanent and has no loop.
- **Recommendation:** have the host send `http://calquanta.com` straight to `https://www.calquanta.com`. That's a hosting or DNS setting, outside this codebase.

**Redirect sanity**
- No internal link points at a redirecting URL: 0 of 181.
- No calculator route was removed. `/og-image.png` keeps its URL (now served by a route instead of a static file).

## 9. Internal-linking, crawl depth and indexability

**Crawl depth** (breadth-first crawl from `/` over the rendered internal links)
- Every sitemap URL is reachable: depth 0: 1, depth 1: 39, depth 2: 123.
- **0 orphans.** No page is more than two clicks from the homepage.

**Inbound links**
- The least-linked page is the flagged FIFA article (1 inbound link), which is intentional (Phase 5).
- The ovulation calculator has 2 (the directory and the pregnancy calculator's related list), which is appropriate for its niche.
- Calculator category views (`/tools?sector=…`) link to all their calculators.
- Articles link to their calculators.
- Related-calculator lists connect alternatives.
- Breadcrumbs carry correct BreadcrumbList data.

**Indexability**
- **HTTP status:** all 163 sitemap pages return 200; unknown paths, unknown calculators, unknown articles, unknown states and uppercase paths return 404.
- **Robots:** all 163 sitemap pages are `index, follow`. Noindex appears only where intended: `/bookmarks`, 404s, and the new search-result views.
- **Search and filter URLs:**
  - `?q=` on `/tools` and `/blog` now returns `noindex, follow` (`generateMetadata` in `app/tools/page.tsx` and `app/blog/page.tsx`), with the canonical still pointing to the base page.
  - `?sector=` and `?topic=` stay indexable and canonicalise to the base page.
  - No uncontrolled indexable duplicates.

**Rendering**
- H1, body text, calculator method sections and FAQ answers are in the server HTML on every page type.
- `test:seo` asserts that no page bails out to client rendering. FAQ answers are server-rendered on 84 pages, per `verify-html-payload`.

**Caching**

| Resource | Cache header |
|---|---|
| Pre-rendered pages | `s-maxage=31536000` (rebuilt on deploy) |
| `_next/static` | `public, max-age=31536000, immutable` |
| `og-image.png`, `logo.png`, `sitemap.xml` | Pre-rendered static routes |
| Dynamic `/tools` and `/blog` | `no-store`, as their filters are server-rendered per request |

**Fonts:** Inter and Geist Mono via `next/font`, self-hosted with `display: swap`.

**JavaScript weight** (production, gzipped)

| Page | JS loaded |
|---|---|
| Static pages | ~200 KB |
| Mortgage calculator | 323 KB |
| QR code generator | 349 KB |

- The shared baseline is mostly the framework: React DOM 233 KB raw, plus the Next router and runtime.
- The one app-specific shared chunk is `localforage` (~29 KB raw, for bookmarks). Loading it lazily is a candidate for the performance phase; it wasn't changed here.

## 10. Image and resource SEO

- **No content `<img>` elements:** icons are an SVG sprite with `aria-hidden`, so no alt text is needed, and none was added to decorative graphics.
- **Social and logo images:** correct dimensions, PNG, statically generated.
- **Missing images:** none referenced.
- **Unused images:** 3 legacy JPGs in `public/images` (`investment.jpg`, `loan.jpg`, `mortgage.jpg`), not linked anywhere. Left in place; you can delete them.

## 11. Validation results

**Phase 6 validation, on the production build**

| Check | Result |
|---|---|
| `pnpm check-types` | ✅ 7/7 packages |
| `pnpm lint` | ✅ 0 errors; 40 warnings, unchanged from Phase 5 |
| `pnpm build` | ✅ 171 routes: 169 pages plus `og-image.png` and `logo.png` |
| `test:engines` / `test:finance` | ✅ 33 known answers + 47 baselines / all regression checks |
| `verify-seo.mjs` (production) | ✅ 163 pages: canonicals preserved, intent titles, WebPage and breadcrumbs on 108 calculator and state pages, sitemap equals the fixture, no build-time `lastmod`, server-side search and blog filters |
| `verify-html-payload.mjs` | ✅ 13.0% below the original; FAQ answers server-rendered on 84 pages |
| Sitemap XML | ✅ Valid (strict .NET XML parse), 163 URLs, absolute https www, 53 real `lastmod` |
| robots.txt | ✅ Served as shown in §4 |
| Canonicals | ✅ 163/163 self-referencing; `og:url` = canonical on 163/163 |
| Metadata duplication | ✅ Duplicate titles 0, descriptions 0, og:titles 0 |
| Social images | ✅ og:image 163/163, twitter:image 163/163; images measured 1200×630 and 512×512 |
| Headings | ✅ One H1 on 163/163; 0 skipped levels (was 70 pages) |
| Structured data | ✅ 0 invalid JSON, 0 duplicate types (homepage WebSite ×2 fixed), 0 problems in the local validator |
| Broken internal links | ✅ 0 of 181 targets; 0 links to redirecting URLs |
| HTTP status probes | ✅ 200 on all sitemap URLs; 404 on 6 invalid paths; 308 on trailing slashes; noindex on `/bookmarks` and search views |
| Crawl depth | ✅ Maximum depth 2; 0 unreached sitemap URLs |
| Batch 2b calculator method checks | ✅ 0 mismatches |
| Visual check | ✅ `/tools/mortgage-calculator` renders as before after the heading-level change |

**Crawl comparison with Phase 5**
- `lastmod` 45 → 53.
- Missing og:image 108 → 0; missing twitter:image 51 → 0.
- WebSite nodes 164 → 163 (homepage duplicate removed).
- FAQPage 1 → 0.
- Average HTML 119,442 → 120,600 bytes, from the image meta tags.

**Scripts used** (in the session scratchpad):
- `p6-audit.mjs`: metadata, canonical, robots, schema types, headings, images, links and crawl depth.
- `p6-schema.mjs`: structured-data rules.
- `p6-js.mjs`: JavaScript weight and server-rendered content.

## 12. Remaining Search Console and manual tasks

These need your accounts or a deployment. None has been done, and nothing here claims indexing or ranking changes.

**1. Deploy, then validate live**
- Run Google's **Rich Results Test** on a representative page of each type:
  - `/`
  - `/tools/mortgage-calculator`
  - `/tools/mortgage-calculator/texas`
  - `/blog/ultimate-tip-calculator-guide`
  - `/blog`
  - `/about`
- Run **validator.schema.org** on the same URLs.
- Check a shared link preview, for example with the Facebook Sharing Debugger or LinkedIn Post Inspector, to refresh cached copies of the old 200×512 image.

**2. Google Search Console**
- Add a **Domain property** for `calquanta.com`. This needs a DNS TXT record you create; I have not invented or added any verification token.
- Submit `https://www.calquanta.com/sitemap.xml`.
- Use **URL Inspection → Test live URL** on the six URLs above, checking indexability, canonical selected by Google, rendered HTML and detected structured data.
- Watch **Pages** (indexing) for "Duplicate, Google chose different canonical" and for any "Excluded by noindex" outside `/bookmarks` and `?q=` searches.
- Check **Enhancements** for Breadcrumbs and Logo after Google recrawls.

**3. Bing Webmaster Tools**
- Import the site from Search Console, or verify it separately.
- Submit the same sitemap.

**4. Preferred domain:** `https://www.calquanta.com` is the canonical host everywhere.
- Ask the host to send `http://calquanta.com` straight to `https://www.calquanta.com` in one hop.

**5. Owner decisions carried over**
- The FIFA streaming article (Phase 5, §10).
- `ads.txt` versus the "no advertising" statement in the privacy policy.
- Re-adding `twitter:creator` only for a handle you control.
- Deleting the unused `public/images/*.jpg`.

**Optional, for the performance phase:** load `localforage` only when bookmarks are used.
