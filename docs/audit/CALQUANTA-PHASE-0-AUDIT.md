# CalQuanta — Phase 0 Audit and Baseline

**Date:** 2026-11-24 · **Branch:** `redes` @ `43b9293` · **Scope:** read-only audit. No existing source files were modified.

Everything below was checked against the source code, a fresh production build (`pnpm --filter web build`), a local production server (`next start`) crawled URL by URL, and the built-in browser. Each finding says whether it was **verified** (observed in code or output) or is an **inference**.

---

## 0. Executive summary

| Area | State | Top risk |
|---|---|---|
| Build | ✅ Production build passes, 164 static pages, 0 errors | 63 Recharts `width(-1)` warnings during prerender (harmless, noisy) |
| Calculators | ✅ 57 tools + 51 state mortgage pages, all in one registry, all routed | Two different UI generations (39 bespoke and 18 on the newer shared shell) |
| Calculation engines | ✅ 19/19 independent known-answer checks pass; the repo's own finance regression passes | No engine-level test suite beyond finance/SEO scripts |
| SEO | ✅ Unique titles and descriptions, self-canonicals, no accidental noindex, every sitemap URL returns 200 | **og:image missing on 101 of 159 indexable URLs**; duplicate `WebSite` schema on home; no category pages; one high-risk article |
| Design system | ⚠️ shadcn default tokens (grayscale) plus a single `--brand` blue; most styling is hard-coded hex and Tailwind classes | Brand blue `#137fec` is **3.98:1** on white, which fails WCAG AA for normal text |
| Mobile | ❌ **No mobile navigation**: below `md`, the header shows only the logo and "Get Started" | Blog, About and Bookmarks can't be reached from the mobile header |
| Accessibility | ⚠️ 24 of 57 tools have form controls without an accessible label (≈116 controls in total) | GPA (12), Barcode (13), Body Fat, Roth IRA (6 each) are the worst |
| Performance | ⚠️ About 490 KB of uncompressed JS even on static blog pages; about 1 MB on Mortgage, QR and Barcode; 3 font families | Recharts, jsPDF, qrcode and jsbarcode are imported statically |
| Trust/E-E-A-T | ⚠️ "CalQuanta Systems Inc." is used as the legal entity in the footer, metadata and Organization schema. There is no Contact page and no editorial policy | The spec forbids invented company details. **Owner must confirm the entity.** |

---

## 1. Existing application architecture

### 1.1 Stack (verified)
- **Monorepo:** pnpm 10.4.1 workspaces + Turborepo 2 (`apps/*`, `packages/*`). Node ≥ 20 (v22.20.0 locally).
- **App:** `apps/web` uses **Next.js 16.4.6** (App Router, Turbopack dev) with React 19.2 and TypeScript 5.9.
  - `apps/web/AGENTS.md` warns that this Next version has breaking changes and that `node_modules/next/dist/docs/` must be read before writing framework code. **Phase 1+ must follow this.**
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), with tokens in `packages/ui/src/styles/globals.css` and a small component layer in `apps/web/app/content.css` (`.cq-*` classes).
- **UI package:** `packages/ui` (shadcn template) currently holds only `button.tsx` and `accordion.tsx`, plus `cn()` in `lib/utils.ts`.
- **Calculation engines** are separate workspace packages consumed as TS source (`transpilePackages` in `next.config.mjs`):
  - `@workspace/financial-engines` (decimal.js, date-fns): mortgage, amortization, auto loan, compound interest, credit card, emergency fund, estate tax, TVM, inflation (with US CPI table), 401(k), Roth IRA, salary (2026 federal/FICA), stock profit, student loan.
  - `@workspace/health-fitness-engines`: BMI, body fat (US Navy), calories (Mifflin-St Jeor), ideal weight.
  - `@workspace/computing-engines`: bandwidth, binary/base conversion, IPv4/IPv6 subnet.
  - `@workspace/date-time-engines`: age, business days (US federal holidays), date shift, day of week, duration, clock time.
  - `@workspace/physics-engines`: speed/distance/time, temperature, kinematics.
  - **App-local logic** in `apps/web/lib/`: `affordability`, `loan`, `pregnancy`, `timecard`, `units`, `word-count`, `color`, `markdown`, `date-utils`, `holidays`, `exports` (CSV/PDF).
- **Other runtime deps:** recharts 3, jspdf + jspdf-autotable (dynamically imported in `lib/exports.ts`, but statically imported in the QR and Barcode generators), qrcode, jsbarcode, marked, localforage (bookmarks), `@cloudflare/speedtest` (dynamically imported), lucide-react, date-fns. `next-themes` is installed but **never used**.
- **No** API routes, server actions, database, CMS, MDX or middleware (verified: no `app/api`, no `route.ts`, no `"use server"`).
- **Content storage:** all content lives in TSX/TS/JSON in the repo.
  - Tool registry: `data/tools.ts`.
  - SEO intent per tool: `data/tool-search-intent.json`.
  - Blog registry: `data/posts.ts` and `data/new-guides.json`.
  - Each article is a hand-written TSX page (19,171 lines across 45 files).
  - Related links: `data/related.ts`, `data/guides.ts`.
- **Rendering:** every page is statically prerendered **except `/tools`**, which is dynamic (`ƒ`) because it reads `searchParams` for `?q=`, `?sector=` and `?category=`.
- **Analytics:** GA4 and GTM come from `@next/third-parties/google`, and only render when `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_GTM_ID` is set. No `.env` exists locally; production values are unknown. **No custom events** are sent anywhere.
- **Ads:** `public/ads.txt` declares an AdSense publisher, but no AdSense script is present in the code.
- **Deployment:** not defined in the repo. There is no `vercel.json`, Dockerfile or output mode, and `.gitignore` mentions `.vercel`. This must be confirmed before any change to `next.config`, redirects or headers.
- **Tooling and scripts:**
  - `pnpm test:seo`: built-HTML SEO regression. It needs `SEO_TEST_ORIGIN` for the dynamic `/tools` page.
  - `pnpm test:finance`: salary, estate and CPI regression.
  - `scripts/verify-html-payload.mjs` and `scripts/register-tool.py` (a tool scaffolder).
  - `docs/seo/*`: prior keyword and payload audits.

### 1.2 Page composition pattern (verified)
- There is no shared route layout for site chrome. **Every page imports `<Header/>` and `<Footer/>` itself**: 57 tool pages, 45 articles and the static pages. This matters for Phase 2. Adding a header/footer via `layout.tsx` without removing the per-page imports would **render the chrome twice**.
- Tool pages come in two generations:
  - **Shared shell (18):** `ToolPageShell` + `ToolUi` primitives (`Field`, `NumberInput`, `ResultPanel`, `Segmented`, `CopyButton`).
    - Tools: base64, color, days-until, final-grade, home-affordability, hourly-to-salary, hours, json, markdown-to-html, markdown-to-text, ovulation, pace, percentage, personal-loan, pregnancy, unit-converter, unix-timestamp, uuid.
  - **Bespoke (39):** each `page.tsx` manually composes breadcrumbs, the calculator, `RelatedTools` and a `*Content.tsx` editorial component. Each calculator has its own markup and styling.
- Root `layout.tsx` defines the default metadata, site-wide `WebSite` and `Organization` JSON-LD, three Google fonts and the `Providers` wrapper (bookmarks context).

---

## 2. Route and page inventory (verified from build output and crawl)

| Route | Type | Count | Notes |
|---|---|---|---|
| `/` | static | 1 | Hero search goes to `/tools?q=` |
| `/tools` | **dynamic** | 1 | Directory. `?sector=finance\|health\|time\|science\|tech\|education` renders a unique `SectorGuide` (about 400 words), but the canonical is always `/tools` |
| `/tools/<slug>` | static | 57 | One per registry entry; registry and routes match exactly |
| `/tools/mortgage-calculator/[state]` | SSG | 51 | 50 states + DC; unknown slug → 404 |
| `/blog` | static | 1 | Lists all 45 posts on one page (no pagination/search/filter) |
| `/blog/<slug>` | static | 45 | Registry and routes match exactly; no duplicates |
| `/about` | static | 1 | Has `#methodology` section |
| `/privacy-policy`, `/terms-of-service` | static | 2 | |
| `/bookmarks` | static | 1 | `noindex, follow`; client-side localforage |
| `/robots.txt`, `/sitemap.xml` | metadata routes | 2 | |
| 404 / global error | | 2 | 404 correctly returns HTTP 404 and `noindex` |

- **Sitemap:** 159 URLs, all returning 200, none noindexed, all with self-canonicals (verified by crawl).
- **Trailing slashes:** `/tools/` returns 308 to `/tools`. Next's default behaviour is correct here.
- **Missing pages the spec requires:** `/contact`, an editorial policy, a content review policy, a disclaimer, and category landing pages (all return 404 today).

---

## 3. Calculator inventory

**Legend:**
- **Exp:** CSV = CSV export, PDF = PDF export, Print = print button, Copy = clipboard, DL = file download.
- **Chart:** Recharts type.
- **Engine:** where the formula lives (`F` = financial-engines, `H` = health, `C` = computing, `D` = date-time, `P` = physics, `lib/x` = app-local).
- **Unlabeled:** form controls with no accessible name (from a DOM audit of the built HTML).

Inputs come from the server-rendered HTML; logic comes from the engines.

### 3.1 Personal Finance (19)
| Tool & URL | Inputs | Outputs / logic | Chart | Exp | Engine | Unlabeled |
|---|---|---|---|---|---|---|
| Salary `/tools/salary-calculator` | amount, frequency, hrs/wk, days/wk, holidays, vacation, filing status, state tax %, pre/post-tax deductions | 2026 federal brackets + standard deduction, FICA (SSA wage cap), flat state %. Net pay by frequency, effective rate | Pie | Print | F `calculateSalary` (regression-tested) | 0 |
| Hourly→Salary `/tools/hourly-to-salary-calculator` | pay & period (7 options), hrs/wk, days/wk, weeks/yr | gross pay at all frequencies | – | – | inline | 0 |
| Mortgage `/tools/mortgage-calculator` | state, price (+slider), down $/% , rate, term, tax, insurance, PMI, HOA, other, 4 annual increase rates | Standard amortization P&I, escrow items, lifetime totals, full schedule | Pie | CSV, PDF, Print | F `calculateMortgage` | 1 |
| ↳ 51 state pages | same + state defaults | `StateMortgageExample` worked example | Pie | same | F | – |
| Home Affordability | income, monthly debts, down, rate, term, tax %, insurance, HOA, PMI %, DTI rule (28/36, 31/43, 36/45) | max home price under front/back-end DTI | – | – | lib/affordability | 0 |
| Auto Loan `/tools/auto-loan-estimator` | price (+slider), down, trade-in, rate, term (months), sales tax, fees | amount financed (trade-in reduces taxable price), payment, schedule | Pie | CSV, PDF, Print | F `calculateAutoLoan` | 0 |
| Personal Loan | amount, rate, term (yrs/mos), origination fee % | payment, APR-style net proceeds, yearly schedule | – | – | lib/loan | 0 |
| Amortization `/tools/amortization-schedule` | amount (+slider), rate, years, start date | payment, schedule | Area | CSV, PDF, Print | F `calculateSimpleLoan` | 0 |
| Compound Interest | initial (+slider), monthly contribution (+slider), rate, years | **monthly compounding only**, contributions at end of month, yearly table | Area | CSV, PDF, Print | F `calculateCompoundInterest` | 0 |
| 401(k) | age, salary, balance, contribution %, match %, match limit, retire age, life expectancy, raise %, return %, inflation % | projected balance, every-5-years table | Area | CSV, PDF, Print | F `calculate401k` | 0 |
| Roth IRA | age, retire age, starting balance, annual contribution, return %, tax rate | balance projection, tax savings | Area, Line, Pie | CSV, PDF, Print | F `calculateRothIra` | **6** |
| Stock Profit | buy, sell, shares, buy/sell commission | net profit, ROI | Bar | Print | F | 0 |
| Emergency Fund | 7 expense lines, target months, savings | target, gap, progress | Pie | Print | F | 0 (labels are auto-generated from camelCase, e.g. "rent Or Mortgage") |
| Estate Tax | 7 asset lines, debts, funeral, charity, state tax, spousal, lifetime gifts, tax year | taxable estate vs federal exemption | Pie | Print | F (regression-tested) | 0 |
| Finance (TVM) | solve-for (FV/PV/PMT/N/I/Y), N, I/Y, PV, PMT, FV, End/Begin | BA-II-style TVM. **I/Y is applied per period** (P/Y = 1), even though the label says "per Year" | – | – | F | 0 |
| Student Loan | amount, rate, term, extra monthly | payment, interest saved, payoff date | Pie | Print | F | 0 |
| Student Loan Repayment | balance, rate, monthly budget | time to payoff, interest, balance timeline | Area | Print | F `calculateLoanPayoff` | 0 |
| Credit Card Payoff | balance, APR, monthly payment or goal months | months/payment, schedule. Throws if payment ≤ interest (UI handles this) | Line, Pie | CSV, PDF, Print | F | **3** |
| Inflation | amount, rate, years; Project / Historical (US CPI) | future value / purchasing power | Line | – | F (CPI regression-tested) | **3** |
| Tip | bill, tip % (presets + custom), people | tip, total, per person | – | – | inline | **2** |

### 3.2 Health & Fitness (7)
| Tool | Inputs | Logic | Chart | Exp | Unlabeled |
|---|---|---|---|---|---|
| BMI | units, height (ft+in / cm), weight | weight/height² (×703 imperial); WHO categories; healthy range 18.5–24.9 | – | – | **3** |
| Calorie | units, sex, age, height, weight, activity | Mifflin-St Jeor BMR × activity factor; loss/gain targets | – | – | **5** |
| Body Fat | units, sex, age, weight, height, neck, waist, (hip) | US Navy circumference formula | Pie | – | **6** |
| Ideal Weight | sex, units, height, weight (opt.), frame size / wrist | Robinson/Miller/Devine/Hamwi comparison | – | – | **3** |
| Pace | solve for pace/time/distance, units, distance presets | pace, splits table | – | – | 0 |
| Pregnancy Due Date | method (LMP / conception / IVF d3 / d5), date, cycle length | Naegele's rule with cycle adjustment | – | – | 0 |
| Ovulation | LMP, cycle length (21–45), luteal phase (9–16) | ovulation day and fertile window | – | – | 0 |

### 3.3 Date & Time (8)
| Tool | Inputs | Logic | Exp | Unlabeled |
|---|---|---|---|---|
| Date Duration | start, end, include end | Y/M/D + totals | Copy | **2** |
| Business Days | count/add mode, dates, include start/end, exclude US federal holidays | weekday count with observed holidays | – | 0 |
| Days Until | target date, include target | countdown/since | – | 0 |
| Age | DOB, as-of date | Y/M/D, totals, next birthday, zodiac | Copy | **2** |
| Time | difference / add-subtract mode, two clock times | crosses midnight | – | **2** |
| Hours (time card) | 7 days × start/end/break, rate, OT threshold, OT multiplier | weekly hours and pay | – | 0 |
| Date | base date, add/subtract, Y/M/W/D, presets | shifted date | – | **5** |
| Day of Week | date | weekday, leap year | – | **1** |

### 3.4 Technology (15)
| Tool | Inputs | Logic | Exp | Unlabeled |
|---|---|---|---|---|
| Cron Job Scheduler | 5 fields / raw expression / presets | field breakdown, next 5 runs | Copy | **5** |
| Bandwidth | file size + unit, speed + unit, converters | transfer time, unit conversions | – | **6** |
| Internet Speed Test | start button | Cloudflare speedtest (dynamic import, third-party network) | – | 0 |
| Binary Converter | text/number mode, swap | text↔binary, bases | Copy | **1** |
| IP Subnet | IPv4/IPv6, address, CIDR | network, broadcast, hosts, masks | Copy | **2** |
| Unix Timestamp | timestamp, datetime-local, local/UTC | two-way conversion | Copy | 0 |
| JSON Formatter | indent (2/4/tab/minify), sort keys | format/validate | Copy | 0 |
| Base64 | encode/decode, URL-safe | UTF-8 safe | Copy | 0 |
| UUID | v4/v7, count 1–1000, case, hyphens, braces | `crypto` generation | Copy | 0 |
| Color Converter | picker, HEX/RGB/HSL | conversions, WCAG contrast | Copy | 0 |
| Markdown→HTML | markdown, line breaks, full document, view mode | `marked` | Copy, DL | 0 |
| Markdown→Text | markdown, keep bullets, show URLs | strip | Copy | 0 |
| Password Generator | length, 4 char sets, exclude ambiguous | crypto random | Copy | **1** |
| QR Code Generator (1,886 LOC) | type (url/text/wifi/email/sms), templates, shapes, colors/gradient, logo upload, ECC | `qrcode` + canvas | PNG, SVG, PDF, Copy | 0 |
| Barcode Generator (2,076 LOC) | symbology, value, label title, colours, sizing, font, product-tag mode, custom fields, **inventory saved in localStorage** | `jsbarcode` | PNG, SVG, PDF (80×50mm), Print | **13** |

### 3.5 Science (4) and Education (4)
| Tool | Inputs | Logic | Unlabeled |
|---|---|---|---|
| Speed | solve for speed/distance/time, values + units | unit-normalized s = d/t | **4** |
| Temperature | value, unit (C/F/K/R) | all four scales | **1** |
| Velocity | v₀, v, a, t, d (SI) | constant-acceleration kinematics solver | **5** |
| Unit Converter | category (length/weight/volume/area/speed/data), value, from, to | factor table (`lib/units`) | 0 |
| GPA | scale (4.0/4.33/%), courses (name, grade, credits), add course | credit-weighted GPA, Latin honors table | **12** |
| Final Grade | current %, target %, final weight % | required final score per letter | 0 |
| Percentage | 6 calculators (X% of Y, X is what % of Y, change, reverse, increase/decrease, difference) | standard formulas | 0 |
| Word Counter | textarea | words, chars, sentences, reading time, keyword density, platform limits | 0 |

### 3.6 Baseline verification run (scratch, not committed)
- Independent known-answer checks against the engines: **19/19 pass**.
  - Mortgage P&I 300k/6.5%/30y = **$1,896.20**.
  - Loan 20k/7%/5y = **$396.02**.
  - Compound 10k/5%/10y monthly = **$16,470.09**.
  - TVM FV = **1,628.89**, PMT = **−2,373.96**.
  - Credit card 5,000/18%/$200 = **32 months**.
  - Stock profit = **190**.
  - BMI metric = **22.9**, imperial = **22.7**.
  - Mifflin BMR = **1,780**.
  - Navy body fat = **16.4%** (hand-computed 16.44).
  - /24 subnet: network, broadcast, **254 usable hosts**.
  - Binary/text conversions.
  - Age 1990-06-15 @ 2026-11-24 = **36y 5m 9d**.
  - Day of week.
  - Temperatures.
  - Speed.
- `pnpm test:finance`: **passes** (2026 salary/estate, historical CPI, published worked examples).
- `pnpm test:seo` against a production server: **passes** (159 pages, schema, breadcrumbs, canonicals, directory links).
- `verify-html-payload.mjs`: **passes** (140 routes, 2,556 icon sprite refs, native FAQ answers on 84 pages).
- **No mathematical bugs found.** Documented behaviours, not bugs:
  - Compound interest ignores its `compoundingFrequency` parameter. It is always monthly, and the UI hard-codes `"monthly"`.
  - TVM treats I/Y as the per-period rate while the label reads "per Year". This is a labelling/UX clarity issue. **Do not change the formula.**
  - `exportToCSV` does not quote or escape values. Current mappers pass raw numbers and `en-US` dates, so nothing breaks today, but this is latent.

---

## 4. SEO implementation and issues

### 4.1 What exists (verified)
- Next Metadata API throughout:
  - Root defaults in `app/layout.tsx`: title template `%s | CalQuanta`, `metadataBase` = `https://www.calquanta.com`, robots `index, follow` with `max-image-preview:large`.
  - Tools: `getBaseSeoTags()` in `data/seo.ts`, driven by `tool-search-intent.json`. It sets title, description, keywords, canonical, OG and Twitter, all with images.
  - Articles: per-page `metadata` exports. `GuideArticle` is used by 4 of them.
  - State pages: `generateMetadata`.
- JSON-LD:
  - `WebSite` + `Organization` @graph on every page (from the layout).
  - `WebPage` on 108 tool/state pages. `SoftwareApplication` is intentionally avoided, per a code comment about not inventing reviews. This is good.
  - `BreadcrumbList` from `ToolBreadcrumbs` (112 pages).
  - `BlogPosting` on all 45 articles.
  - `CollectionPage` + `ItemList` on `/tools`.
  - `WebSite` + `SearchAction` on the home page.
- `robots.ts`: allow `/`, disallow `/api/` (which doesn't exist), sitemap declared.
- `sitemap.ts`: static pages, tools, blog and state pages.
- `public/llms.txt` with a `<link rel="describedby">`.
- Native `<details>` FAQs, so answers are present in the HTML.

### 4.2 Issues (verified by crawling the production build)
| # | Issue | Evidence | Severity |
|---|---|---|---|
| S1 | **og:image missing on 101/159 indexable URLs**: home, `/tools`, `/blog`, about, privacy, terms, all 45 articles and all 51 state pages. These pages define their own `openGraph` object, and Next **replaces** nested `openGraph` instead of merging it, so the layout's image is lost. `twitter:image` is missing on 51. | crawl | High |
| S2 | **Duplicate `WebSite` schema on `/`**. The layout @graph emits one with `@id`, and the page emits a second without `@id` (with the SearchAction). | crawl | Medium |
| S3 | **Heading order**: `/` and `/tools` render an `<h2>` before the `<h1>` (the "Calculations Made Simple" pill in the hero). | crawl | Low–Med |
| S4 | **No category landing pages.** Sector content exists only behind `?sector=` with canonical `/tools`, so about 2,400 words of unique sector copy are not independently indexable. | code | High (growth) |
| S5 | **Sitemap `lastmod`** exists only on the 45 articles. Tools and state pages have none. `changeFrequency: "daily"` on tools does not reflect reality. | sitemap.xml | Medium |
| S6 | **Organization schema**: the name "CalQuanta Systems Inc." is unverified, the logo is `favicon.ico` (Google wants a ≥112px raster), and there is no `sameAs`. Twitter `creator: "@CalQuanta"` is unverified. | code | Medium (trust) |
| S7 | **High-risk article** `/blog/watch-fifa-world-cup-2026-live-free-streaming-guide`. It promotes unofficial streaming (camel1.tv, sportzfys.com, "Sportzfy APK download"), with 16 followed outbound links (`rel="noopener noreferrer"`, no `nofollow`/`sponsored`). It is the only page with `FAQPage` schema, has an 87-char title and a 172-char description, and the event is over. | code + crawl | **High (site-reputation / spam-policy risk)** |
| S8 | **Off-topic cluster**: 4 QR articles + 3 barcode articles + 1 custom-fields article. They are on-brand for the QR/Barcode tools, but the spec asks for a review. | registry | Review |
| S9 | **Blog taxonomy is fragmented**: 19 categories for 45 posts (e.g. "Finance" 9, "Personal Finance" 3, "Strategy" 2, "Business Strategy" 4, "Computer Science" 1, "Time" 1). There are no category URLs. | registry | Medium |
| S10 | **Breadcrumbs**: blog articles have no `BreadcrumbList` and no visible breadcrumb. Tools use a flat Home › Calculators › Tool path (no category level). | crawl | Medium |
| S11 | Titles over 60 characters on ~90 URLs (mostly 61–65, including the `| CalQuanta` suffix). Only 2 exceed 70 (`/tools`: 73, FIFA: 87). This is cosmetic, so trim only where it's natural. | crawl | Low |
| S12 | Root `keywords` meta (20 terms) is inherited by every page that doesn't override it. Google ignores it, but it's noise. | code | Low |
| S13 | Thin pages (<600 words): `/privacy-policy` (313), `/terms-of-service` (339), `/about` (426), unix-timestamp, base64, uuid, business-days, one barcode article. | crawl | Low–Med |
| S14 | `/blog` (237 KB of HTML) and `/tools` (185 KB) are the heaviest documents. All 45 posts and all 57 tools are rendered in one page each. | crawl | Low |
| S15 | Hero search builds `/tools?q=…`. These URLs are canonicalized to `/tools` (correct). The SearchAction target uses the same pattern (fine). | code | OK |

No duplicate titles, no duplicate descriptions, no invalid JSON-LD, no accidental noindex, no non-200 URLs in the sitemap.

---

## 5. Design system and reusable components

### 5.1 Tokens (verified)
- `packages/ui/src/styles/globals.css` holds the **default shadcn neutral oklch palette** (grayscale primary) plus three custom tokens:
  - `--brand: #137fec`
  - `--bg-light: #f6f7f8`
  - `--bg-dark: #101922`
- No typography, spacing, shadow or semantic success/warning/error tokens.
- Components use **hard-coded colours**: `#0d141b`, `#4c739a`, `#cfdbe7`, `#e7edf3` and the Tailwind `slate-*` scale. The radius vocabulary is inconsistent (`rounded-lg`, `-xl`, `-2xl`, `-4xl`).
- **Dark mode is dead code.**
  - `<html class="light">` is forced, there is no ThemeProvider, and `next-themes` is unused.
  - Yet thousands of `dark:` classes ship, and `@custom-variant dark (&:is(.dark *))` exists.
  - Recommendation: keep it light-only for the redesign. Plan dark mode deliberately later rather than carrying the classes.
- **Fonts:** three families are loaded (Manrope as body, plus Geist and Geist Mono), 75 KB of woff2 on every page. The spec suggests Inter or DM Sans.
- `content.css` holds `.cq-page`, `.cq-content`, `.cq-heading`, `.cq-panel`, `.cq-text-link` and the FAQ styles. This is a good seed for a component layer.

### 5.2 Contrast (computed, WCAG 2.x)
| Pair | Ratio | AA normal text |
|---|---|---|
| Current brand `#137fec` on white (links, `text-brand`) and white on brand (buttons) | 3.98 | ❌ |
| Brand on `#f6f7f8` | 3.71 | ❌ |
| `#4c739a` muted on white / on bg-light | 4.97 / 4.63 | ✅ |
| Spec navy `#172D65` on white | 13.13 | ✅ |
| Spec blue `#3159A5` on white | 6.77 | ✅ |
| Spec secondary text `#687386` on white / on `#F7F9FC` | 4.79 / 4.54 | ✅ (just) |
| **Spec teal `#2EAAA9` on white** | **2.82** | ❌ Use it only for decorative accents or large/bold UI; it needs a darker text variant |

### 5.3 Reusable components today
| Group | Components | Notes |
|---|---|---|
| Layout/nav | `landing/Header`, `landing/Footer`, `tools/ToolBreadcrumbs` | Header has **no mobile menu** and no search; Footer is minimal |
| Landing | `HeroSection`, `TrustStats` (count computed from registry — truthful), `PopularTools` (should be "Featured" unless usage data exists), `CalculatorGuide`, `HowItWorks`, `FAQSection`, `FinalCTA`, `landing/ToolCard` | Two different `ToolCard` components exist (`landing/` and `tools/`) |
| Directory | `ToolsBrowser` (client, 337 LOC), `ToolsSidebar`, `SectorGuide`, `tools/ToolCard` (bookmark toggle) | |
| Tool page | `ToolPageShell`, `ContentBlock`, `SimpleTable`, `ToolUi` (`ToolFrame`, `Panel`, `ResultPanel` with `aria-live`, `BigResult`, `StatList`, `Field`, `NumberInput`, `Segmented`, `CopyButton`, `INPUT_CLASS`…), `RelatedTools`, `ToolIntentGuide`, `PrintButton` | `ToolUi` is the best base for Phase 1 primitives |
| Content | `ArticleDetails` (41 articles), `GuideArticle` (4), `content-icons.tsx` (SVG sprite, `public/icons/content.svg`) | |
| packages/ui | `Button` (cva), `Accordion` (Radix) | Barely used |

---

## 6. Performance and accessibility observations

### 6.1 Performance (local production build, uncompressed decoded sizes; not field data)
| Page | JS | CSS | Fonts | HTML |
|---|---|---|---|---|
| `/` | 572 KB (10 files) | 166 KB | 75 KB (3) | 75 KB |
| `/tools` | 606 KB | 166 KB | 75 KB | 185 KB |
| `/blog` and an article | 491 KB | 166 KB | 75 KB | 237 / 68 KB |
| `/tools/percentage-calculator` | 604 KB | 166 KB | 75 KB | 67 KB |
| `/tools/mortgage-calculator` | 1,005 KB | 166 KB | 75 KB | 125 KB |
| `/tools/qr-code-generator` | 1,067 KB | 166 KB | 75 KB | 80 KB |
| `/tools/barcode-generator` | 1,111 KB | 166 KB | 75 KB | 82 KB |

Observations:
- **~490 KB of JS on a purely static article** points to a heavy shared client baseline. `Providers` (localforage bookmarks) wraps everything, and `RelatedTools` and the cards are client components. 73 files are `"use client"`.
- Recharts is imported statically in 12 calculators. jsPDF is imported statically in QR and Barcode, but dynamically in `lib/exports`. Lazy-loading charts and exports below the fold is the main win.
- **CSS is 166 KB** (inference: `@source "../../../apps/**/*.{ts,tsx}"` may also scan build/output folders, and the `dark:` variants double the utilities). Verify in Phase 7.
- About 1 MB of unused images (`public/images/investment.jpg`, `loan.jpg`, `mortgage.jpg`, none referenced). There are no `<img>`/`next/image` content images at all, so LCP is text (good).
- 63 Recharts `width(-1)/height(-1)` warnings during prerender and in the browser console. ResponsiveContainer measures 0 on the server. This is harmless but should get `minWidth`/`initialDimension` to avoid CLS on hydration.
- No third-party requests on load locally (GA/GTM are disabled without env vars).
- Field CWV (CrUX/PSI) was not available offline and should be captured from production before Phase 7.

### 6.2 Accessibility
- ❌ **No mobile navigation** (verified at 375px: logo + "Get Started" only).
- ❌ **~116 unlabeled form controls across 24 tools.** The worst are Barcode (13), GPA (12), Roth IRA (6), Body Fat (6), Bandwidth (6) and Calorie (5). Visible `<label>`s exist but aren't associated (`htmlFor`/nesting missing).
- ⚠️ Icon-only bookmark buttons on every tool card rely on `title` and have no `aria-pressed`.
- ⚠️ The hero search input has no `<form>`/`role="search"`, and its submit button is `hidden sm:block`, so mobile users must press Enter.
- ⚠️ The brand colour fails AA for text (see 5.2).
- ⚠️ Decorative `animate-bounce` on the 404 page, and no `prefers-reduced-motion` handling anywhere.
- ⚠️ Emergency Fund labels are generated from camelCase keys ("rent Or Mortgage").
- ✅ Good: `ResultPanel` uses `aria-live`, `Segmented` uses `fieldset`/`legend` with a focus-visible ring, breadcrumbs use `aria-current`, `SimpleTable` uses `scope="col"`, FAQ `summary` has a focus style, `lang="en"` is set, and there is one H1 per page on all 159 URLs.

---

## 7. Breaking-change risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | **Next 16 API differences** (e.g. async `params`/`searchParams`, metadata merging rules). Code written from memory may break. | Read `node_modules/next/dist/docs/` before each framework-level change (per `AGENTS.md`). Run `next build` and `test:seo` after every phase. |
| R2 | **Double header/footer** if chrome moves into `layout.tsx` while 100+ pages still import it. | Phase 2: introduce a `(site)` route-group layout and remove the per-page imports in the same change, verified by a crawl that counts `<header>` elements. |
| R3 | **Restyling 39 bespoke calculators** risks dropping inputs, sliders, exports, print styles (`print:hidden`) or chart behaviour. | Phase 4: migrate one calculator at a time against a per-tool checklist built from §3 (inputs, outputs, exports). Add engine tests first. Keep each `*Content.tsx` intact. |
| R4 | **Global token changes** (`--primary`, `--border`, radius) restyle every page at once. 3,000+ hard-coded classes won't follow tokens. | Phase 1 adds **new namespaced tokens** (`--cq-*`) and new primitives alongside the old ones. Remap legacy tokens only after pages migrate. |
| R5 | **URL changes**: tool slugs, `/blog/<slug>`, state pages. | Keep every slug. New category pages must use **new, non-colliding paths**. `/tools/<category>` would collide with tool slugs, so use e.g. `/categories/finance` (to be decided in Phase 3). The canonical fixture (`scripts/fixtures/seo-canonical-urls.json`) already guards this. |
| R6 | **`/tools` is dynamic** (searchParams). Making it static or adding indexable filter URLs could create duplicate content or break `?q=` from the hero and SearchAction. | Keep the canonical `/tools` behaviour. Keep `?q`/`?sector` working (possibly client-side). |
| R7 | **Removing or redirecting articles** (FIFA, QR/barcode) without traffic and backlink data. | Needs the owner's Search Console data. FIFA: recommend removing the outbound promotion or returning 410/noindex, pending an owner decision. No action without approval. |
| R8 | **Organization identity** ("CalQuanta Systems Inc.") appears in layout metadata, schema and the footer. | The owner must confirm the legal name. If it isn't registered, replace it with "CalQuanta" in Phase 5/6. |
| R9 | **Bookmarks and Barcode inventory** live in the browser's localforage/localStorage. Key changes would wipe user data. | Never rename `calquanta-bookmarks` or the barcode storage keys. |
| R10 | **Analytics** depends on env vars set outside the repo. | Don't touch `GoogleAnalytics`/`GoogleTagManager` wiring. Events added later must not include financial or health inputs. |
| R11 | **Deployment target is unknown** (no config in the repo). | Confirm the host (Vercel? Hostinger Node?) before adding redirects, headers or image config. |
| R12 | Tailwind v4 `@source` globs in the shared `globals.css` affect class generation for every app. | Change the globs only with a before/after CSS size and visual check. |

---

## 8. Recommended implementation sequence

This follows the spec's phases, adjusted for what the audit found.

1. **Phase 1: Design system (additive only).** Tokens, typography, containers, primitives. Nothing visible changes on existing pages except an optional `/_design` preview (noindex). Details below.
2. **Phase 2: Global layout.**
   - Route-group layout and a new `SiteHeader` with **mobile navigation** and a search dialog.
   - New `SiteFooter` with Contact and legal links.
   - Remove the per-page Header/Footer imports in one sweep.
3. **Phase 6a (pulled forward): quick, safe SEO fixes.** These are independent of the redesign and recover value immediately:
   - Shared OG/Twitter image defaults (S1).
   - Deduplicated `WebSite` schema (S2).
   - Hero h2→p (S3).
   - Sitemap `lastmod` (S5).
   - Organization fields once confirmed (S6).
4. **Owner decision: content (S7/S8/S9).** FIFA article, QR/barcode cluster, category taxonomy.
5. **Phase 3: Homepage and discovery.**
   - New home page and directory.
   - Category landing pages at a non-colliding path, reusing the existing `SectorGuide` copy as their unique introductions.
   - "Featured" instead of "Popular".
6. **Phase 4: Calculator template.**
   - Migrate the 39 bespoke tools onto an extended `ToolPageShell`, a few per PR.
   - Fix label associations as part of each migration.
   - Lazy-load charts and exports.
7. **Phase 5: Blog and trust pages.** Article template with breadcrumbs and TOC, consolidated categories, Contact, Editorial Policy, Content Review, Disclaimer.
8. **Phase 6b: Remaining technical SEO.** Category breadcrumbs, `BreadcrumbList` on articles, title trims.
9. **Phase 7: Performance and accessibility.** Fonts (3 → 1 family), Recharts/jsPDF code-splitting, CSS size, reduced motion, delete unused images.
10. **Phase 8: QA.**

---

## 9. Phase 1 implementation plan (awaiting approval)

**Goal:** a token-based CalQuanta design system and reusable primitives, **added alongside** the current styles so no existing page changes appearance or behaviour in this phase.

### 9.1 Pre-work (no production code)
1. Read the Next 16 docs in `apps/web/node_modules/next/dist/docs/` for fonts (`next/font`), CSS and metadata.
2. Add a **baseline test suite** as new files (nothing existing is edited):
   - `scripts/verify-engines.cjs`: the 19 known-answer checks from §3.6, extended to every engine function with at least one case each (loan, 401k, Roth, emergency fund, auto loan, kinematics, bandwidth, business days, duration, `lib/*`).
   - A root `package.json` script `test:engines`. This is the **only** edit to an existing file, and only with your approval. Otherwise it stays runnable via `node scripts/verify-engines.cjs`.

### 9.2 Tokens (`packages/ui/src/styles/tokens.css`, new; imported from `globals.css`)
- **Colour** (namespaced `--cq-*` so shadcn and legacy tokens are untouched):
  - navy `#172D65`, blue `#3159A5` (primary interactive; 6.77:1), teal `#2EAAA9` (decorative only) plus a darker teal for text (target ≥ 4.5:1).
  - bg `#FFFFFF`, bg-subtle `#F7F9FC`, text `#172033`, text-muted `#687386`, border `#E6EAF0`.
  - success, warning and error, each with an accessible text and background pair.
  - Every text/background pair is verified at ≥ 4.5:1 with a small contrast script.
- **Typography:**
  - One family: **Inter** via `next/font` (variable, `display: swap`), exposed as a new CSS variable. It is not applied to `body` yet; it gets applied in Phase 2 when the chrome switches.
  - Fluid `clamp()` scale: display, h1, h2, h3, body-lg, body, label, input, button, caption/meta.
- **Spacing** (4-px base), **radius** (sm 6 / md 10 / lg 14; no `4xl`), **shadow** (xs/sm/md, subtle), **motion** (durations and easing, with a `prefers-reduced-motion` reset).
- Exposed to Tailwind v4 through `@theme inline` as `bg-cq-*`, `text-cq-*`, `rounded-cq-*`, etc.

### 9.3 Primitives (`packages/ui/src/components/`, new files; existing `button.tsx`/`accordion.tsx` left as is)
- `Container` (sm/md/lg/xl widths, responsive gutters) and `Section` (vertical rhythm).
- `Heading` / `Text` (map to the type tokens; semantic level separate from visual size).
- `CqButton` (primary / secondary / ghost / link; sizes; visible focus ring; `asChild` link support).
- `Card` (default / interactive / muted; header/body/footer slots; no heavy rounding).
- `Badge` (category, "New").
- **Form set:**
  - `FormField`: label, hint, error, and `id`/`htmlFor`/`aria-describedby`/`aria-invalid` wiring. This fixes the unlabeled-control class of bugs by construction.
  - `TextInput` / `NumberInput` with prefix/suffix (`$`, `%`).
  - `Select`, `Checkbox`, `RadioGroup` / `Segmented`.
  - Built so the existing `ToolUi` API can be re-pointed to them in Phase 4 without changing calculator logic.
- `ResultCard` / `StatList` (successors to `ResultPanel`, `BigResult`, `StatList`, keeping `aria-live`).
- `Callout` (info / warning for finance and health disclaimers).

### 9.4 Verification for Phase 1
- `pnpm build` succeeds and `pnpm check-types` and `pnpm lint` stay clean.
- `test:finance`, `test:seo` (with a production server) and the new engine suite all pass.
- **Visual non-regression:** screenshots of `/`, `/tools`, one bespoke tool, one shell tool, `/blog` and one article are compared before and after. They are expected to be identical.
- An optional noindex `/design-system` preview page (excluded from the sitemap, `robots: noindex`) shows every token and primitive in desktop and mobile layouts. **Requires your OK**, since it adds a route.
- Deliverable: a design-system section in `docs/` describing the tokens and component APIs.

### 9.5 Explicitly out of scope for Phase 1
- No changes to Header/Footer, page layouts, calculator components, engines, metadata, sitemap, robots, content or URLs.

### 9.6 Decisions needed from you
1. **Legal entity:** is "CalQuanta Systems Inc." a real registered company? If not, it will be replaced with "CalQuanta" in Phase 5/6.
2. **Contact information** to publish (email/form) for the Contact page.
3. **FIFA streaming article:** remove the promotional outbound links and noindex it, return 410, or keep it as is? Is there Search Console traffic or backlink data I can see?
4. **Font:** Inter (recommended) or DM Sans?
5. **Hosting platform** (Vercel, Hostinger Node, other), for redirects, headers and image config.
6. May I add a `test:engines` script to the root `package.json` and a noindex `/design-system` preview route?
