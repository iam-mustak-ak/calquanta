# CalQuanta — Phase 5 Report: Blog, Content & Trust Pages

**Status:** Phase 5 is complete and waiting for approval. Nothing is committed. All 45 article URLs are preserved. 4 new trust pages were added. No articles were deleted or redirected.

**Phase 5 test results**

| Check | Result |
|---|---|
| Lint | 0 errors; 40 warnings, down from 59 |
| Types, build, engine and finance tests | ✅ |
| SEO test | ✅ 163 pages |
| HTML payload | ✅ |
| Calculator method checks | ✅ |
| All 57 blog and trust pages, 375–1440px | ✅ 0 overflow; exactly one H1; no skipped heading levels |

---

## 1. Existing content inventory

**Overview**
- 45 published articles, each with a route at `/blog/<slug>` and an entry in `data/posts.ts` (41) or `data/new-guides.json` (4).
- No orphan routes, no missing routes, no duplicate slugs or titles, no cover images.

**Categories:** the original `category` field used **19 categories** for 45 articles, 10 of them with a single article: Finance 9, Technology 6, Health & Fitness 6, Business Strategy 4, Personal Finance 3, Retirement Planning 2, Strategy 2, Physics 2, plus one article each in 11 others.

**Authors:** `posts.ts` lists every article as "CalQuanta Team". The pages themselves credited invented authors:
- In JSON-LD: "CalQuanta Systems Inc." (a legal entity that may not exist), "CalQuanta Health Team", "Economic Intelligence Unit" and similar.
- In visible author boxes: "CalQuanta Real Estate Lab", "Quantitative Finance Lab", "Kinematics Lab … aerospace" and similar.

**Analytics and backlinks:** I have no access to Google Analytics or Search Console, so traffic and backlink data are **not available**. No article was judged on traffic, and none was removed.

**Read times:**
- Stated read times were 2–4× the real length, for example "18 min read" on a 1,276-word article.
- They are now recalculated from each article's rendered word count at 230 words per minute (§3).

**Inventory**

In the table below:
- **Words** counts the rendered article body.
- **Read time** shows stated → recalculated.
- **H1** is the visible headline, kept verbatim from the original.

| Article | Original category | Topic (new) | Published | Updated | Words | Read time | H1 (visible headline) |
|---|---|---|---|---|---|---|---|
| [Mortgage Payment vs. Principal and Interest: A Worked Example](/blog/mortgage-payment-vs-principal-interest-example) | Mortgage Planning | Personal Finance | 2026-11-08 | — | 650 | 5 → 3 min | Mortgage Payment vs. Principal and Interest: A Worked Example |
| [An Extra $100 on a Student Loan: Payment and Interest Example](/blog/extra-100-student-loan-payment-example) | Student Loans | Personal Finance | 2026-11-08 | — | 635 | 6 → 3 min | An Extra $100 on a Student Loan: Payment and Interest Example |
| [Cron Every 15 Minutes: Expressions, Time Zones and Examples](/blog/cron-every-15-minutes-examples-time-zones) | Developer Tools | Technology | 2026-11-08 | — | 661 | 6 → 3 min | Cron Every 15 Minutes: Expressions, Time Zones and Examples |
| [Mbps vs. MB/s: Calculate Download Time for a 1 GB File](/blog/mbps-vs-mb-per-second-download-time) | Internet and Networking | Technology | 2026-11-08 | — | 626 | 5 → 3 min | Mbps vs. MB/s: Calculate Download Time for a 1 GB File |
| [2026 401(k) Contribution Limits: How Much Can You Save?](/blog/2026-401k-contribution-limits) | Retirement Planning | Personal Finance | 2026-02-19 | 2026-11-08 | 562 | 5 → 2 min | 2026 401(k) Contribution Limits: How Much Can You Save? |
| [How to Maximize Your Retirement Savings with Our 401(k) Calculator](/blog/401k-retirement-calculator-guide) | Retirement Planning | Personal Finance | 2026-02-19 | 2026-11-08 | 1407 | 8 → 6 min | How to Maximize Your Retirement Savings with Our 401(k) Calculator |
| [5 Steps to Retire a Millionaire Using a 401(k) Calculator](/blog/5-steps-to-retire-millionaire-with-401k-calculator) | Wealth Building | Personal Finance | 2026-02-20 | — | 584 | 6 → 3 min | 5 Steps to Retire a Millionaire Using a 401(k) Calculator |
| [The Ultimate Guide to Age Calculation: Understanding Chronological Age and Life Milestones](/blog/ultimate-age-calculator-guide) | Personal Productivity | Everyday Math & Science | 2026-02-20 | 2026-11-08 | 1713 | 12 → 7 min | The Ultimate Guide to Age Calculation |
| [Understanding Amortization: The Comprehensive Guide to Loan Repayment and Interest Savings](/blog/understanding-amortization-schedules-guide) | Personal Finance | Personal Finance | 2026-02-20 | — | 1291 | 15 → 6 min | The Comprehensive Guide to Amortization |
| [The Ultimate Guide to Auto Loan Estimators: Mastering Your Car Purchase](/blog/ultimate-auto-loan-estimator-guide) | Personal Finance | Personal Finance | 2026-02-20 | 2026-11-08 | 1276 | 18 → 6 min | The Ultimate Guide to Auto Loan Estimators |
| [The Complete Guide to Internet Bandwidth: Mbps, MBps, and Download Times](/blog/understanding-bandwidth-internet-speed-guide) | Technology | Technology | 2026-02-20 | — | 1147 | 14 → 5 min | Understanding Bandwidth & Internet Speed |
| [The Language of Silicon: The Ultimate Guide to Binary Conversion](/blog/ultimate-binary-converter-guide) | Computer Science | Technology | 2026-02-20 | — | 1042 | 16 → 5 min | The Language of Silicon |
| [Beyond the Scale: The Comprehensive Guide to BMI and Health Metrics](/blog/understanding-bmi-health-metrics-guide) | Health & Fitness | Health & Fitness | 2026-02-20 | — | 920 | 15 → 4 min | Beyond the Scale: The BMI Guide |
| [Master Your Composition: The Ultimate Guide to Body Fat Percentage](/blog/ultimate-body-fat-percentage-guide) | Health & Fitness | Health & Fitness | 2026-02-20 | — | 968 | 16 → 4 min | Master Your Composition |
| [Master Your Metabolism: The Ultimate Guide to Calories and TDEE](/blog/ultimate-calorie-tdee-nutrition-guide) | Health & Fitness | Health & Fitness | 2026-02-20 | — | 1029 | 18 → 4 min | Master Your Metabolism |
| [The Math of Wealth: The Ultimate Guide to Compound Interest](/blog/ultimate-compound-interest-guide) | Finance | Personal Finance | 2026-02-20 | — | 923 | 15 → 4 min | The Magic of Compounding |
| [Escape the Debt Trap: The Ultimate Credit Card Payoff Guide](/blog/ultimate-credit-card-payoff-guide) | Finance | Personal Finance | 2026-02-20 | — | 897 | 17 → 4 min | Escape the Debt Trap |
| [The Science of Duration: The Ultimate Guide to Date Calculation](/blog/ultimate-date-duration-calculator-guide) | Strategy | Everyday Math & Science | 2026-02-20 | — | 702 | 14 → 3 min | The Science of Duration |
| [Build Your Fortress: The Ultimate Guide to Emergency Funds](/blog/ultimate-emergency-fund-calculator-guide) | Finance | Personal Finance | 2026-02-20 | — | 858 | 16 → 4 min | The Math of Security |
| [Protect Your Legacy: The Ultimate Estate Tax Planning Guide](/blog/ultimate-estate-tax-calculator-guide) | Finance | Business & Tax | 2026-02-20 | 2026-11-08 | 836 | 16 → 4 min | The Math of Generational Wealth |
| [Master the Math: The Ultimate Time Value of Money (TVM) Guide](/blog/ultimate-finance-tvm-calculator-guide) | Finance | Personal Finance | 2026-02-20 | — | 823 | 15 → 4 min | The Architecture of Value |
| [Mastering the Invisible Thief: The Ultimate Inflation Guide](/blog/ultimate-inflation-purchasing-power-guide) | Strategy | Personal Finance | 2026-02-20 | 2026-11-08 | 722 | 14 → 3 min | Mastering the Invisible Thief |
| [Mastering the Grid: The Ultimate IP Subnetting Guide](/blog/ultimate-ip-subnet-mask-guide) | Technology | Technology | 2026-02-20 | — | 738 | 15 → 3 min | The Math of Connectivity |
| [The Ultimate Mortgage Guide: Master Your Home Finance](/blog/ultimate-mortgage-calculator-guide) | Finance | Personal Finance | 2026-02-20 | — | 757 | 16 → 3 min | The Math of Ownership |
| [The Ultimate Guide to Roth IRA: Tax-Free Wealth Building](/blog/ultimate-roth-ira-calculator-guide) | Finance | Personal Finance | 2026-02-20 | 2026-11-08 | 701 | 15 → 3 min | The Math of Tax-Free Growth |
| [Master Your Paycheck: The Ultimate Salary Math Guide](/blog/ultimate-salary-paycheck-math-guide) | Career | Business & Tax | 2026-02-20 | 2026-11-08 | 771 | 15 → 3 min | The Math of your Earnings |
| [The Physics of Motion: The Ultimate Speed & Time Guide](/blog/ultimate-speed-distance-time-guide) | Physics | Everyday Math & Science | 2026-02-20 | — | 603 | 12 → 3 min | The Physics of Momentum |
| [The Ultimate Stock Profit Guide: Mastering ROI & Metrics](/blog/ultimate-stock-profit-calculator-guide) | Finance | Personal Finance | 2026-02-20 | — | 689 | 14 → 3 min | The Math of Alpha |
| [The Ultimate Student Loan Guide: Master Your Repayment Strategy](/blog/ultimate-student-loan-repayment-guide) | Finance | Personal Finance | 2026-02-20 | — | 694 | 15 → 3 min | The Math of Graduation |
| [The Ultimate Guide to Kinematics & Velocity: Mastering the Equations of Motion](/blog/ultimate-velocity-kinematics-guide) | Physics | Everyday Math & Science | 2026-02-21 | — | 1098 | 18 → 5 min | The Architecture of Kinematics |
| [The Ultimate Guide to Calendar Math & Date Calculation](/blog/ultimate-date-calculator-guide) | Time | Everyday Math & Science | 2026-02-21 | — | 721 | 11 → 3 min | The Architecture of Calendar Math |
| [The Art of the Perfect Tip: The Ultimate Tipping Guide](/blog/ultimate-tip-calculator-guide) | Personal Finance | Everyday Math & Science | 2026-03-19 | — | 747 | 10 → 3 min | The Art of the Perfect Tip |
| [Decode Your GPA: The Ultimate GPA Calculator Guide](/blog/ultimate-gpa-calculator-guide) | Education | Everyday Math & Science | 2026-03-19 | — | 691 | 12 → 3 min | Decode Your GPA |
| [Your Password Is Weaker Than You Think: The Ultimate Security Guide](/blog/ultimate-password-security-guide) | Technology | Technology | 2026-03-19 | — | 806 | 14 → 4 min | Your Password is Weaker Than You Think |
| [The Ultimate Guide to QR Code Design: How to Customize QR Codes for Your Brand](/blog/ultimate-guide-qr-code-design-branding) | Technology | Technology | 2026-06-23 | — | 748 | 12 → 3 min | Transforming QR Codes from Boring Barcodes into Branded Assets |
| [Static vs. Dynamic QR Codes: Which Should You Use for Your Business?](/blog/static-vs-dynamic-qr-codes-business-guide) | Business Strategy | Business & Tax | 2026-06-23 | — | 700 | 10 → 3 min | Static vs. Dynamic QR Codes: Which is Best? |
| [QR Code Best Practices: How to Ensure Your QR Codes Scan Every Time](/blog/qr-code-best-practices-scanning-guide) | Technology | Technology | 2026-06-23 | — | 812 | 9 → 4 min | Why Your QR Code Won't Scan: Best Practices Guide |
| [How to Create a QR Code for Your Business: A Step-by-Step Guide](/blog/how-to-create-qr-code-business-guide) | Business Strategy | Business & Tax | 2026-06-23 | — | 649 | 8 → 3 min | How to Create a Branded QR Code: Step-by-Step Guide |
| [The Ultimate Guide to Barcode Symbologies: CODE128, EAN-13, and Beyond](/blog/ultimate-guide-barcode-symbologies-retail-logistics) | Technology | Technology | 2026-06-24 | — | 602 | 10 → 3 min | The Ultimate Guide to Barcode Symbologies |
| [How to Design and Print Custom Barcode Labels for Inventory Management](/blog/how-to-design-print-custom-barcode-labels-inventory) | Business Strategy | Business & Tax | 2026-06-24 | — | 623 | 9 → 3 min | How to Design & Print Custom Barcode Labels |
| [Streamlining Small Business Logistics with Custom Fields in Barcode Labels](/blog/importance-custom-fields-product-barcode-tagging-business) | Business Strategy | Business & Tax | 2026-06-24 | — | 486 | 8 → 2 min | Streamlining Small Business Logistics with Custom Barcode Fields |
| [The Ultimate Guide to Ideal Body Weight: Formulas, Frame Sizes, and Healthy Targets](/blog/ultimate-guide-ideal-body-weight-formulas) | Health & Fitness | Health & Fitness | 2026-06-24 | — | 906 | 11 → 4 min | The Ultimate Guide to Ideal Weight |
| [Ideal Body Weight vs. BMI: Which Health Metric Actually Matters?](/blog/ideal-body-weight-vs-healthy-bmi-comparison) | Health & Fitness | Health & Fitness | 2026-06-24 | — | 630 | 12 → 3 min | Ideal Weight vs. BMI |
| [How to Determine Your Body Frame Size: The Science of Skeletal Structure](/blog/why-body-frame-size-matters-ideal-weight-wrist) | Health & Fitness | Health & Fitness | 2026-06-24 | — | 571 | 10 → 2 min | Measure Your Frame Size |
| [How to Watch FIFA World Cup 2026 Live for Free — Complete Streaming Guide](/blog/watch-fifa-world-cup-2026-live-free-streaming-guide) | Sports & Streaming | (none — under review) | 2026-07-15 | — | 1336 | 8 → 6 min | Watch FIFA World Cup 2026 Live & Free |

### Findings

**Duplicate or overlapping content.** I'm not recommending any merges without traffic data. Three clusters overlap but serve different search intents:
- 401(k): limits / calculator guide / "5 steps to a million".
- Ideal weight: formulas / ideal weight vs BMI / frame size.
- QR codes: design / static vs dynamic / scanning best practices / create for business.

**Thin content.** None. The shortest article is 486 words (custom barcode fields), and it is a focused how-to.

**Outdated content.**
- The 2026 figures I checked are current: 401(k) $24,500, catch-up $8,000 and $11,250 for ages 60–63, IRA $7,500, Roth phase-out from $153,000, gift exclusion $19,000, estate exemption $15 million, Social Security wage base $184,500, and the $2.13 tipped minimum wage (unchanged since 1991).
- One value needs manual verification (§10): the inflation guide's 2025 CPI-U annual average of 321.943.

**Irrelevant or legally sensitive content.**
- *Watch FIFA World Cup 2026 Live & Free* is unrelated to calculators and directs readers to unlicensed streaming services (Camel Live, Sportzfy).
- It also suggests a VPN and carries 16 followed external links.
- It is **flagged, not changed** (§10). It is kept out of featured, related-article and calculator suggestions and listed under "More guides".

**Calculator support.** 44 of 45 articles explain an existing calculator via the explicit mapping in `data/guides.ts`. The FIFA article is the exception.

**Broken links.**
- All 54 internal link targets used inside articles exist.
- External sources (IRS, NIST, studentaid.gov, man7, CFPB, SSA, BLS) are valid. CFPB, SSA and BLS block automated requests (HTTP 403), so they couldn't be machine-verified, but the URLs are the official ones.

---

## 2. Blog components created or modified

**New**
- **`components/blog/ArticleLayout.tsx`**: the shared article template.
  - Breadcrumbs: Home › Blog › Topic › Article, plus BreadcrumbList JSON-LD.
  - Topic eyebrow (links to the topic view), H1 and intro.
  - Byline from data, published date, updated date (only when it differs), read time.
  - Sticky table of contents for articles with 4 or more H2s; it sits first on phones.
  - "Run the numbers as you read" calculator call-to-action above the body.
  - Body typography (`.cq-article`).
  - Footer: "Calculators used in this guide" cards, primary sources, next steps (calculator, more guides in the topic, methodology and editorial policy) and related articles (same topic, ranked by shared calculators, then recency).
  - BlogPosting JSON-LD built from `data/posts.ts`: real author, dates, `articleSection`, publisher reference.
- **`components/blog/ArticleCard.tsx`**: card with topic, read time, title (stretched link), excerpt and dates.
- **`components/layout/InfoPage.tsx`**: shared layout for About, policies and Contact. Breadcrumbs plus JSON-LD, H1, intro, last-updated date, a sidebar of all trust pages and article typography.
- **`data/blog.ts`**:
  - topics, with an explicit slug → topic mapping for all 45 articles;
  - the featured article and the articles held under review;
  - source lists, moved unchanged from the old `ArticleDetails`;
  - lookups for related articles and calculators, and date formatting.
- **CSS in `app/content.css`**: `cq-article-*`, `cq-toc`, `cq-chip`, `.cq-article` typography rules at zero specificity. Legacy blog classes (`cq-section-heading`, `cq-panel`, `cq-article-title`, `cq-article-intro`, `cq-text-link`) now use design tokens.

**Modified**
- **`app/blog/page.tsx`**, redesigned:
  - Intro and a server-side search form (`?q=`, works without JavaScript).
  - Topic chips with counts (`?topic=`) and `aria-current`.
  - A featured article (*Mortgage Payment vs. Principal and Interest*: recent, worked-example, about the main calculator).
  - All articles grouped by topic, with links to the related calculator categories.
  - Results and "no results" states; CollectionPage JSON-LD.
  - Filtered views keep the canonical `/blog`.
  - **No pagination:** 45 articles grouped under 5 topic headings read better as one crawlable page, and filters cover narrowing down.
- **`components/tools/GuideArticle.tsx`**: now a thin wrapper around `ArticleLayout`; its table and callout use tokens.

**Removed:** `components/tools/ArticleDetails.tsx`. It is replaced by the template and `data/blog.ts`. No route used it.

### Content organization (topics)

**Topics**

| Topic | Articles | Related calculator categories |
|---|---|---|
| Personal Finance | 16 | Finance |
| Business & Tax | 6 | Finance, Technology |
| Health & Fitness | 6 | Health & Fitness |
| Technology | 9 | Technology |
| Everyday Math & Science | 7 | Date & Time, Education & Math, Science |

**How the clusters were chosen**
- "Mathematics & Science" and "Everyday Calculations" were merged because science had only 2 articles.
- No empty topics were created.
- The original `category` values are kept in the data; nothing was deleted.

---

## 3. Articles reviewed and improved

**All 45 articles:**
- Moved onto `ArticleLayout`.
- H1 text and intro kept verbatim, including the existing headlines.
- Metadata (`title`, `description`, canonical, Open Graph) unchanged.

The migration was done by `b5-article.cjs` (bespoke pages) and `b5-guide-toc.cjs` (`GuideArticle` pages). Each page was then compared word by word with git `HEAD`. The only removals are:
- the per-page JSON-LD (replaced by the template's);
- the hero badges;
- the author boxes, described below.

| Improvement | Scope |
|---|---|
| Invented author attributions removed | Per-page JSON-LD authors ("CalQuanta Systems Inc.", "…Health Team", "Economic Intelligence Unit", …) replaced by the real `posts.ts` byline. 28 visible "Written by CalQuanta … Lab/Team" author boxes removed; the template shows "By CalQuanta Team" |
| Raw Markdown shown on the page | 156 `**bold**` instances (31 articles) and inline backticks → `<strong>` / `<code>`. 41 spaces restored where JSX dropped a line break next to a tag |
| `prose` classes that never applied | The typography plugin isn't installed, so lists had no bullets and paragraphs no spacing. Replaced by `.cq-article` typography |
| Heading structure | Every H2 got an id and feeds the table of contents. 60 skipped levels fixed in 34 articles (H2→H4 card titles promoted to H3; 2 stat-card labels before the first H2 became styled paragraphs) |
| Dark promo blocks and oversized cards | Converted to the light accent callout and neutral callouts; decorative blobs removed; status colours raised to the 700 shade for contrast |
| Read times | Recalculated from rendered words for all 45; values changed in `posts.ts` and `new-guides.json` |
| Broken sentence | *401(k) calculator guide*: "If you are closer to to 5% or 6%." → "If you are closer to retirement, a lower estimate such as 5% or 6% is more cautious." |
| Unused icon imports | 24 removed |

**Not rewritten:** article bodies were not rewritten. The brief asks for improvements only where there's a clear benefit, and wording changes need the owner's voice.

---

## 4. URLs preserved or changed

- **Preserved:** all 45 `/blog/<slug>` URLs and all pre-existing pages. `test:seo` confirms every previously indexed URL keeps its canonical.
- **Added:** `/editorial-policy`, `/content-review-policy`, `/disclaimer`, `/contact`. They are in the sitemap and in `scripts/fixtures/seo-canonical-urls.json` (159 → 163).
- **Changed or redirected:** none.
- **Query views:** `/blog?topic=…` and `/blog?q=…` are server-rendered and keep the canonical `/blog`.

---

## 5. Internal-linking improvements

- **Articles → calculators:** every article except the flagged one gets:
  - a call-to-action above the body;
  - a "Calculators used in this guide" card list;
  - a "Next steps" link, with descriptive anchors (the calculator's name).
- **Articles → articles:** 3 related articles in the same topic, ranked by shared calculators.
- **Articles → topics:** the breadcrumb, the eyebrow and "Read more {Topic} guides" link to `/blog?topic=…`.
- **Topics → calculator categories:** each topic section links its related categories, for example Personal Finance → Finance calculators.
- **Calculators → articles:** unchanged and still driven by `data/guides.ts`. The 4 newest guides are linked from calculator pages, which the SEO test checks.
- **Trust pages:**
  - cross-linked through the InfoPage sidebar;
  - linked from the footer (Editorial policy, Content review policy, Contact, Disclaimer);
  - linked from the blog index footer note and from each article's next steps.
- **Result:** 99 distinct internal link targets from articles, 0 broken.

---

## 6. Trust pages created or updated

| Page | Status | What changed |
|---|---|---|
| `/about` | Rewritten | Removed unsupported claims: "premier digital laboratory", "web's most trusted", "obsessively accurate", an "Open Source" card although the repo is private, "Your data never leaves your device" although Google Analytics runs, and "Meet our team" in the meta description although no team is shown. Now states what the site offers (counts come from the data), who it is for, the existing **#methodology** section (anchor kept, text kept), privacy and limits |
| `/privacy-policy` | Rewritten to match the code | **Removed:** the Google AdSense claim (there are no ads in the code or on the live site) and `privacy@calquanta.com` (calquanta.com has no MX records, so it can't receive mail). **Added:** Google Analytics 4 (live on calquanta.com, ID G-W5W4NP1CC8, set via `NEXT_PUBLIC_GA_ID`) with its cookies and opt-out; bookmarks storage (`calquanta-bookmarks`, localforage); barcode-generator local storage keys; the Cloudflare speed test (only after you press start); hosting request logs; no sale of data |
| `/terms-of-service` | Restructured | Same clauses as the March 20, 2026 version, in plainer wording and the shared layout. Governing law (California) and "parent entity" kept **as is**, but flagged (§10) |
| `/editorial-policy` | **New** | Purpose, the "CalQuanta Team" byline with no claimed credentials, sourcing for year-specific figures, the date policy, the November 2026 review, corrections, no advertising |
| `/content-review-policy` | **New** | Describes only checks that exist: shared calculation modules; known-answer, baseline-snapshot and financial regression checks; engine-generated worked examples; the year-specific figure check; the correction process with real examples (Wi-Fi QR escaping, ITF-14). States that the QR and barcode generators are not yet covered by the automated checks and that results are not certified by licensed professionals |
| `/disclaimer` | **New** | Estimates; financial and tax-year limits; health formulas not a diagnosis; technical tools; guides; no professional relationship; external links |
| `/contact` | **New**, per your choice | States plainly that there is no direct contact channel yet and points to the policies. Add the real channel when it exists |

---

## 7. SEO changes

- **Titles, descriptions and canonicals:**
  - Unique titles and descriptions on the 4 new pages.
  - About, Privacy and Terms descriptions updated to match their content.
  - Article metadata unchanged; canonicals unchanged.
- **Structured data:**
  - BlogPosting on all 45 articles, generated from data: real author "CalQuanta Team" as an Organization, `datePublished` and `dateModified` from the data, `articleSection`, publisher. This replaces 41 hand-written blocks with inconsistent or invented authors.
  - BreadcrumbList on all articles and trust pages; CollectionPage on `/blog`.
  - The FIFA article's existing FAQPage is kept unchanged.
  - No review or rating markup.
- **Headings:** one H1 per page, no skipped levels, and H2 ids for the contents links.
- **Sitemap:** includes the 4 new pages, with no noindex added anywhere.
- **Tests:**
  - `verify-seo.mjs` now fetches the dynamic `/blog` from the test server, as it already did for `/tools`.
  - A new "Blog server filters" check confirms topic and search filtering happen on the server and keep the canonical.
  - `verify-html-payload.mjs` reads dynamic routes from `SEO_TEST_ORIGIN` when no pre-rendered file exists.

**Crawl comparison with the end of Phase 4, 163 URLs**
- 4 new URLs.
- BreadcrumbList 112 → 160.
- CollectionPage 1 → 2.
- No title, description, canonical or H1 regressions.
- `/blog` shrank from 255,828 to 164,127 bytes.
- The average page grew from 116,212 to 119,442 bytes, from the article footer and related-article cards.

---

## 8. Accessibility and responsive testing

**Pages and widths tested:** the blog index, 3 filtered views, all 45 articles and all 7 trust pages at 375 and 1440px, plus 8 representative pages at 430, 768 and 1024px (136 page loads).

| Check | Result |
|---|---|
| Horizontal overflow | ✅ 0 |
| Exactly one H1 | ✅ all |
| Skipped heading levels | ✅ 0, after the 60 fixes |
| Images without alt text | ✅ 0 |
| Links without text | ✅ 0 |
| Contents links pointing at missing ids | ✅ 0 |
| Topic chips | ✅ `aria-current`; counts visible; ≥40px targets |
| Search | ✅ Labelled field, `role="search"`, results status, a working "no results" state |
| Contrast | ✅ Tokens meet WCAG AA (body 16.27:1, muted 5.48:1, blue 6.77:1, blue on its tinted background 6.07:1); status colours on the 700 shade |

**Site-wide bug found and fixed: invisible keyboard focus**
- In Tailwind v4, `outline-none` sets the outline-style variable to `none`, and `focus-visible:outline-2` only sets the width.
- So every element using the `outline-none focus-visible:outline-2` pattern had **no visible focus ring**. That included the shared `cq-focus` and `cq-text-action` classes from Phase 1 and the shared focus constant in `packages/ui/src/lib/cq.ts`.
- **Fix:** add `outline-solid` next to every `outline-2` focus variant: 22 places across 8 files, including the `has-[…]` card and segmented-control rings.
- **Verified with real Tab key presses:** the header link and the topic chip now show `solid 2px` in the brand blue.

---

## 9. Build and test results

| Check | Result |
|---|---|
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 40 warnings, down from 59 because the article import clean-up removed old ones |
| `test:engines` | ✅ 33 known answers, 47 baselines |
| `test:finance` | ✅ |
| Production build | ✅ 169 routes |
| `test:seo` (production) | ✅ 163 pages, including the new blog filter checks |
| HTML payload | ✅ 13.0% below the original; FAQ answers on 84 pages |
| Batch 2b method checks | ✅ 0 mismatches |
| Article audit (production) | ✅ 45/45: one H1; BlogPosting and BreadcrumbList; all contents anchors resolve; calculator call-to-action and related articles on 44 (all except the flagged article) |
| Console errors | ✅ None on the blog, articles or trust pages. One error seen during development came from a hot reload while the topic field was being added; the production pages render correctly |

---

## 10. Content requiring manual or legal review

**1. FIFA World Cup streaming article** (`/blog/watch-fifa-world-cup-2026-live-free-streaming-guide`)
- **Issue:** promotes unlicensed streaming apps (Camel Live, Sportzfy), suggests a VPN, and carries 16 followed external links to those sites. It is unrelated to CalQuanta's purpose.
- **Risk:** copyright and legal exposure, and site-quality signals.
- **Recommendation:** unpublish with a 410 or a redirect to `/blog`, or at least `noindex` and `rel="nofollow"` on its links.
- **Status:** left unchanged pending your decision.

**2. Terms of Service**
- Governing law ("the State of California") and "parent entity" may not reflect a real entity or jurisdiction.
- Please confirm them with a qualified lawyer, along with the limitation-of-liability wording, which was reworded slightly for clarity.

**3. Privacy Policy and analytics consent**
- Google Analytics 4 runs on calquanta.com without a cookie consent banner. Visitors in the EU/UK (GDPR/ePrivacy) and some US states may require consent or an opt-out mechanism.
- Have the policy reviewed for jurisdiction-specific rights (access, deletion, CCPA "Do Not Sell/Share").
- Confirm who the hosting provider is so it can be named if required.

**4. Contact channel**
- None exists. calquanta.com has no MX records.
- Add a working address or form and update `/contact`, the Privacy Policy "Changes" section and the Editorial Policy "Corrections" section.

**5. Inflation guide figure**
- The 2025 CPI-U annual average (321.943) couldn't be verified automatically, because BLS blocks automated requests. Please check it against the BLS table linked in the article.

**6. Health articles** (6 articles, Health & Fitness topic)
- These are "your money or your life" topics. There is no medical review, and the policies say so honestly.
- Consider adding a named, qualified reviewer if you have one. Don't add one otherwise.

**7. Headline wording**
- Many H1s are abstract ("The Math of Alpha", "Mastering the Invisible Thief") while their titles are descriptive.
- They are kept verbatim per the scope rules. Rewording them to match the search intent is an editorial decision for you.

**8. Owner-facing policy statements**
- The editorial and content review policies describe current practice and the November 2026 review.
- Please confirm you're happy to commit to the stated standards: dated updates, primary sources for year-specific figures, and corrections.
