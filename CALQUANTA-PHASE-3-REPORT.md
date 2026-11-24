# CalQuanta: Phase 3 Report (Homepage Redesign and Calculator Discovery)

**Date:** 2026-11-24 · **Branch:** `redes` (on top of the committed Phase 2) · **Status:** complete, uncommitted, awaiting approval.

Phase 3 rebuilds the homepage as a calculator discovery page on the Phase 1 design system and the Phase 2 layout. Search is shared with the header, so there is one search system.

- No calculator pages, formulas, routes, sitemap entries or other pages' metadata were changed.

---

## 1. Audit of the previous homepage

| Previous section | What it did | Decision |
|---|---|---|
| `HeroSection` | H1 "Free Online Calculators for Everyday Decisions". An `<h2>` pill appeared *before* the H1. The search pushed `/tools?q=` on Enter only, and the button was hidden on phones. Badges: "No account required", "Export to PDF/CSV", "Real-time updates" | **Replaced.** New hero with live search (the `/tools?q=` route is kept as the no-JS fallback); heading order fixed |
| `TrustStats` | "Free", tool count (computed from the registry, accurate), "Plan Smarter" | **Merged** into the hero CTA and the Why section (count still computed) |
| `PopularTools` | 9 curated calculators. A comment says they were "ordered by Google Search Console clicks and impressions". Badges "MOST USED", "POPULAR", "NEW". The bookmark star was a `role="button"` nested *inside* the card link | **Kept the same 9 calculators in the same order** as "Featured calculators". The popularity and "NEW" badges were dropped because the data isn't in the repo to verify them. Bookmarking is kept, now as a real button beside the link |
| `CalculatorGuide` | "Choose a calculator for your question": six subject descriptions linking to `/tools?sector=…` | **Content preserved** as the category card descriptions. The Education text was extended to cover the final-grade and percentage tools, which are in that category |
| `HowItWorks` | Three steps, including "Download a detailed PDF report or share your calculations with an advisor" | **Removed.** PDF export exists on only some finance tools, so the claim was inaccurate |
| `FAQSection` | Five questions | **Questions kept, answers corrected:** "regularly tested against professional financial software" can't be verified, and "all calculations… in your browser" didn't mention the speed-test exception |
| `FinalCTA` | Not used anywhere. Contained "Talk to an Expert" and "No credit card required. Cancel anytime." | **Deleted** (dead code with untrue claims) |

**SEO before:**
- Title "Free Online Calculators: Finance, Health & Math | CalQuanta", a description, and canonical `/`.
- Missing `og:image` and `twitter:image`.
- A second `WebSite` JSON-LD entity duplicating the layout's.
- An `<h2>` before the H1.

**Functionality to preserve:**
- Search into the directory (`/tools?q=`).
- Bookmark toggles.
- Links to the 9 featured calculators and the 6 category views.

---

## 2. Homepage sections implemented

| # | Section | Content |
|---|---|---|
| 1 | **Hero** | Eyebrow "Free online calculators"; **H1 "Smart calculators. Clearer decisions."**; supporting text; **live calculator search**; "Try:" links (Mortgage, Percentage, Date, BMI calculators); primary CTA **"Explore all 57 calculators"** → `/tools`; secondary "Browse categories" → `#categories` |
| 1b | **Worked examples** (hero side panel) | Three real results computed at build time by the calculator engines: mortgage P&I on $300,000 at 6.5% over 30 years = **$1,896.20**; $10,000 at 5% for 10 years = **$16,470.09**; BMI at 70 kg and 175 cm = **22.9 (normal weight)**. Each links to its calculator. These values are also known-answer tests in `scripts/verify-engines.cjs` |
| 2 | **Browse calculators by category** (`#categories`) | Six cards for the six categories that actually exist. Each has an icon, the preserved description, a **count computed from the registry**, three example calculator links, and a "View all N … calculators" link |
| 3 | **Featured calculators** | 9 cards (icon, name, description, category, bookmark button, whole-card link) plus a link to the full directory |
| 4 | **Why use CalQuanta?** | Four verifiable points (see [Trust claims and how they were verified](#trust-claims-and-how-they-were-verified)), plus links to "How we calculate" (`/about#methodology`) and "About CalQuanta" |
| 5 | **Latest guides** | The 3 most recently published blog posts **by their real publication dates** (2026-11-08), each with category, date, read time and a link to the calculator it supports. "Browse all guides" → `/blog` |
| 6 | **FAQ** | 5 questions with corrected answers in native `<details>` (answers present in the server HTML). Links to the Privacy Policy |
| 7 | **Final CTA** | "Find the right calculator for your next decision": Explore all calculators (`/tools`) and Read the guides (`/blog`) |

**Not included:**

- **Recently added calculators.** The tool registry stores no addition dates. Git history could supply them, but that isn't available at build time on every host. I stopped the git lookup when you interrupted, so I didn't build this section rather than guess dates.
- **"Related recommendations".** These already exist on every calculator page, and repeating them on the homepage would lengthen it without adding value.

### Trust claims and how they were verified

| Claim | Basis |
|---|---|
| Free, with no account | The app has no authentication, accounts or paywall; all 57 tools are public routes |
| Methods you can check | Calculator pages carry method/assumption content (`*Content.tsx` components; `ToolPageShell` content blocks; `/about#methodology`) |
| Runs in your browser | The app has no API routes or server actions (audit §1). The speed test, which uses Cloudflare, is called out in the FAQ |
| Works on any device | Phase 2 and Phase 3 responsive sweeps; keyboard tests |

---

## 3. Components created, modified and removed

### Created

| File | Purpose |
|---|---|
| `components/home/HomeSections.tsx` | Server components: `HomeHero`, `CategorySection`, `FeaturedCalculators`, `WhyCalQuanta`, `LatestGuides`, `HomeFAQ`, `HomeCTA` |
| `components/home/home-data.ts` | Homepage data, derived only from the tool registry, blog registry, `toolGuideSlugs` and the engines. It throws at build time if a referenced calculator disappears |
| `components/home/HeroSearch.tsx` | Client: inline hero search (see [Search functionality and data source](#4-search-functionality-and-data-source)) |
| `components/discovery/CalculatorCard.tsx` | Server: consistent calculator card with a stretched title link (one descriptive, crawlable anchor per card) and a visible focus ring on the whole card |
| `components/discovery/BookmarkButton.tsx` | Client: `<button aria-pressed>` using the existing `BookmarksContext` (same `localforage` key, so existing bookmarks still work) |
| `components/layout/useCalculatorSearch.ts` | Shared search state hook: lazy index loading, ranking, status text, directory fallback URL |
| `components/layout/SearchResults.tsx` | Shared results list: loading, error and no-results states; arrow/Home/End keyboard navigation |

### Modified

| File | Change |
|---|---|
| `app/page.tsx` | New section composition; Open Graph and Twitter images; `WebSite` JSON-LD now uses the layout's `@id` (one entity); title, description and canonical **unchanged** |
| `components/layout/SearchDialog.tsx` | Refactored onto `useCalculatorSearch` + `SearchResults` (same behaviour, about 80 fewer lines) |
| `app/content.css` | Shared classes: `cq-calc-card`, `cq-stretched-link`, `cq-section-title`, `cq-section-lead`, `cq-text-action`, `cq-search-result` |

### Removed (no remaining references)

`components/landing/` `HeroSection`, `TrustStats`, `PopularTools`, `CalculatorGuide`, `HowItWorks`, `FAQSection`, `FinalCTA` and `ToolCard`. Their useful content was carried over as described in §1.

---

## 4. Search functionality and data source

**One search system:**
- `components/layout/search-index.ts` (from Phase 2) builds the index from `data/tools.ts` and `data/tool-search-intent.json`: name, description, primary and secondary keywords, intent heading, category and subcategory.
- Both the header dialog and the hero use the same `searchTools()` ranking, through `useCalculatorSearch` and `SearchResults`.

**Ranking:** every word must match. Title matches outrank keyword matches, which outrank description matches, and a title that starts with the query ranks highest.

**Hero search behaviour:**
- Results appear while typing (up to 6) in a dropdown, with an announced count ("6 calculators found").
- **Enter** opens the top result.
- **↓** moves into the results, ↑/↓/Home/End move between them, and ↑ on the first result returns to the input.
- **Escape** closes the list and returns focus to the input.
- Clicking outside or tabbing away closes the list.
- **No results:** "No calculators match …" with suggestions and a "Browse all calculators" link.
- **Every result links directly** to the existing `/tools/<slug>` route; "See all results in the calculator directory" goes to `/tools?q=…`.
- **Without JavaScript**, it's a normal `GET /tools?q=` form, and the directory already filters on the server.
- **Lazy loading:** the index is code-split and fetched only when the input is first focused. Verified in production that it isn't requested on page load.

---

## 5. Categories and featured calculators selected

**Categories:** the six real directory categories, linked to their existing category views. Counts are computed from the registry at build time.

| Category | Count | Link | Example calculators |
|---|---|---|---|
| Finance | 19 | `/tools?sector=finance` | Mortgage, Salary, Compound Interest |
| Health & Fitness | 7 | `/tools?sector=health` | BMI, Calorie, Pregnancy Due Date |
| Date & Time | 8 | `/tools?sector=time` | Date, Age, Hours |
| Technology | 15 | `/tools?sector=tech` | IP Subnet, Password Generator, QR Code Generator |
| Science | 4 | `/tools?sector=science` | Speed, Temperature, Unit Converter |
| Education & Math | 4 | `/tools?sector=education` | GPA, Final Grade, Percentage |

The brief's suggested groupings ("Business & Tax", "Mathematics & Science", "Everyday Calculations") don't match the current inventory. There is no business category, and the math tools sit in Education. Inventing those groupings would give misleading counts, so the existing six are used.

Dedicated category landing pages don't exist yet. The existing `?sector=` views are the "actual category pages": they render a unique sector guide on the server and canonicalise to `/tools`. If dedicated pages are created later, only `components/layout/nav-links.ts` needs to change.

**Featured calculators** (the previous homepage's curated list, same order):

1. Date
2. Tip
3. Days Until
4. Pregnancy Due Date
5. Percentage
6. Hours
7. Mortgage
8. Home Affordability
9. Internet Speed Test

---

## 6. SEO improvements

| Item | Before | After |
|---|---|---|
| Title / description / canonical | As above | **Unchanged** (keyword-relevant and unique; canonical `https://www.calquanta.com`) |
| H1 | "Free Online Calculators for Everyday Decisions", with an `<h2>` before it | **"Smart calculators. Clearer decisions."** as the first heading; no heading precedes it; no skipped levels (h1 → h2 → h3). "Free online calculators" is kept as the eyebrow and in the intro text |
| `og:image` / `twitter:image` | Missing (audit S1) | Present (`/og-image.png`, 1200×630) |
| JSON-LD | Two separate `WebSite` entities (audit S2) | One entity: the page node shares `@id` `https://www.calquanta.com/#website` with the layout's, keeping the `SearchAction`. No `FAQPage` markup, because the homepage isn't eligible for FAQ rich results |
| Internal links | About 20 | **40 unique crawlable links in `<main>`**: directory, 6 categories, 23 distinct calculators, 4 blog URLs, About, Methodology, Privacy. No generic "click here" anchors |
| Content | Thin-ish marketing copy | About 1,470 words of server-rendered, task-oriented content |

**Verified with the production crawl of all 159 sitemap URLs (Phase 2 vs Phase 3):** the only differences were the homepage gaining an `og:image` and no longer having a heading before its H1. Every other title, description, canonical, robots tag, schema and heading result is identical. `pnpm test:seo` passes.

---

## 7. Responsive testing

Checked at **375, 430, 768, 1024 and 1440px**:

- **Overflow sweep:** iframes at all 5 widths for `/`, `/bookmarks` and a calculator page; **0px horizontal overflow**.
- **Screenshots:**
  - 1440: two-column hero with the examples panel; 3-column categories and featured grids; 4-column Why section.
  - 375: single column; the search button is visible at every width (it was hidden on phones before).
  - 430 (production): the search dropdown fits the screen.
- **Fixes during testing:**
  - The hero placeholder was cut off at 375px, so it was shortened to "Search, e.g. mortgage or BMI". The full label stays available to screen readers.
  - Escape from inside the results reopened the list, so the event order was fixed.

---

## 8. Build and test results

| Check | Result |
|---|---|
| `pnpm --filter web build` | ✅ Pass (165 pages) |
| `pnpm check-types` | ✅ 7/7 |
| `pnpm lint` | ✅ 0 errors; 59 warnings, unchanged and all pre-existing; new files clean |
| `pnpm test:engines` | ✅ 33 known answers + 47 snapshots: calculation outputs unchanged |
| `pnpm test:finance` | ✅ Pass |
| `pnpm test:seo` (production server) | ✅ 159 pages, including server search (`?q=mortgage`, `?q=take-home pay`), sector guides and directory links |
| `verify-html-payload.mjs` | ✅ Pass; native FAQ answers verified on 84 pages (the homepage FAQ reuses the shared `content-faq-item` class, so the check covers it) |
| Hero search | ✅ "loan" → 6 results, announced; ↓/↓ moves through results; Escape closes and returns focus; "zzqx" → no-results state announced; "take-home pay" + Enter → `/tools/salary-calculator`; "percent" at 430px in production → Percentage first |
| Header search (after refactor) | ✅ Ctrl+K → "subnet" → IP Subnet Calculator, announced |
| Links | ✅ All 40 unique homepage links return 200; `#categories` anchor exists |
| Mobile navigation | ✅ Unchanged from Phase 2 (header code untouched apart from the search refactor) |
| Calculators | ✅ Engine suite unchanged; no calculator files modified |
| Console (production) | ✅ No errors |
| Page weight (production) | Homepage references 655 KB raw / 201 KB gzip of JS, about 9 KB more than a static page such as `/about` (646 KB), which is the hero search and bookmark buttons. The search index (~70 KB) loads only on focus. HTML is 24 KB gzipped (more content than before) |

---

## 9. Remaining issues and notes

1. **Category pages:** links use the existing `/tools?sector=` views (canonical `/tools`). Dedicated, indexable category landing pages would need new routes, sitemap entries and an update to the SEO URL fixture, so they need your go-ahead. They can be switched in `nav-links.ts` and `home-data.ts`.
2. **No "recently added" section**, because addition dates aren't stored with the calculators. If you want it, the cleanest source is an `addedAt` field in `data/tools.ts`.
3. **The H1 changed** to the brief's "Smart calculators. Clearer decisions.". The keyword-bearing title tag, description and canonical are unchanged, and "free online calculators" appears in the eyebrow and intro. If you'd rather keep the keyword in the H1 itself, a one-line alternative is "Free online calculators for clearer decisions".
4. **Homepage HTML grew** (24 KB gzipped) because it now has far more content and links. The 9 featured cards inline their Lucide icons; switching them to the sprite later could save a few KB.
5. **The old calculator `ToolCard`** (`components/tools/ToolCard.tsx`, used by Related Tools, the directory and Bookmarks) still has the old style. Unifying it with `CalculatorCard` belongs to the Phase 4 calculator template work.

**Phase 3 is complete. Waiting for approval before proceeding.**
