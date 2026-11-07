# CalQuanta SEO audit — 8 November 2026

Implementation follow-up: [completed fixes, verification, and deployment checklist](IMPLEMENTATION.md). The findings below are the pre-fix snapshot retained for comparison.

Follow-up: [repository-wide review and Search Console checklist](PROJECT-REVIEW.md), including fresh build checks, dependency advisories, and reproduced engine defects.

## Assessment

The current site has no obvious sitewide technical block to indexing. All 134 URLs in the live sitemap returned HTTP 200, had self-referencing www HTTPS canonicals, and had no noindex directives in their HTML or HTTP headers. However, the main tools directory depends on client rendering, many state pages repeat the same content, financial content contains demonstrably outdated facts, and titles repeat the brand name. These are actionable problems; they do not establish Google's exact reason for excluding a particular URL.

Scope: repository inspection, the nine supplied Search Console/domain screenshots, a public HTTP crawl of all sitemap URLs, robots.txt, redirect variants, a missing-page test, bookmarks, the shared social image, and Google's/IRS's official documentation. No application source or deployment configuration was changed. Audit files are the only project changes.

## What the screenshots mean

The screenshots report 53 excluded URLs: 19 “Page with redirect” and 34 “Crawled — currently not indexed.” These are historical report counts, not a current verified count of excluded canonical pages. The screenshots do not show the total indexed count, so they cannot establish that most current pages are unindexed.

- **19 redirects:** Examples are HTTP and non-www URLs. This is expected when www HTTPS is the preferred version. Live testing confirmed `https://calquanta.com/tools/finance-calculator` returns 308 to the identical www path, which returns 200. HTTP apex takes two permanent redirects through HTTPS apex; HTTP www redirects to HTTPS www. No loop was observed. Keep the preferred host consistent. Do not remove correct redirects merely to clear this report or keep restarting validation for intentional redirects.
- **34 crawled, not indexed:** These include www pages, so correcting the apex redirect alone cannot resolve them. Google fetched those URLs but had not indexed them at the time recorded. Inspect the current canonical URLs, their indexed reports, and Google's rendered HTML. A successful live test establishes current accessibility, not inclusion in Google's index.
- A failed validation is not evidence of a penalty. Intentional redirect URLs continue to redirect, and excluded content can remain excluded after another validation attempt.

Google explains these statuses in its [Page indexing report documentation](https://support.google.com/webmasters/answer/7440203?hl=en).

## Priority findings

### 1. High: the tools directory omits its directory content from initial HTML

Live `https://www.calquanta.com/tools` returns 200 but includes `BAILOUT_TO_CLIENT_SIDE_RENDERING` and “Loading tools...”. It has no main element in the response and its links are limited to shared navigation/footer links. The full calculator listing is missing from the initial HTML.

Source: `apps/web/app/tools/page.tsx:63` wraps `ToolsBrowser` in Suspense; `apps/web/components/tools/ToolsBrowser.tsx:21` depends on `useSearchParams` in a client component. This is a verified rendering dependency, not proof Google cannot execute the JavaScript.

The initial-HTML link graph across all 134 sitemap pages contains no incoming anchors to `/tools/cron-job-scheduler` or `/tools/day-of-week-calculator`. They are in the sitemap and may become linked after JavaScript executes, so this is not a claim of absolute orphaning.

**Action:** Render the default directory, heading, and named calculator anchors on the server. Add client filtering as an enhancement. Keep `/tools` as the canonical directory for filter variants unless a distinct landing page merits indexing. Verify important links in the original response and Google's URL Inspection rendered page. Add contextual links between calculators and their corresponding guides, particularly the articles linked only from the blog index.

### 2. High: 51 state mortgage pages offer very similar editorial content

The sitemap contains 50 states plus DC: approximately 38% of its URLs. The route uses the same calculator, content template, and FAQs, with state names and preset price/tax/insurance values substituted. State data has no source URL, observation date, or review date fields.

The Connecticut and Minnesota main-text strings are identical after normalizing those two state names and numeric values. This is a text-template comparison, not a Google duplicate-content classification; the numerical defaults do provide some distinct functionality. The screenshots specifically show several state mortgage URLs excluded.

Source: `apps/web/app/tools/mortgage-calculator/[state]/page.tsx`, `apps/web/components/calculators/MortgageCalculatorContent.tsx:18`, `apps/web/data/states.ts:1`.

**Action:** Start with a small set of states with demonstrable demand. Add sourced and dated local assumptions, local tax/assessment explanations, a worked payment example, and useful local references. Compare actual page value before deciding whether to consolidate other state pages into the main calculator. Do not automatically canonicalize every state to the parent or noindex all states: those changes intentionally surrender individual state-page search eligibility. If consolidation is chosen, align redirects/canonicals, internal links, and sitemap entries with that decision.

### 3. High: financial facts labeled 2026 contain older limits

Verified in both repository and live page text:

| Item | Current article | Official 2026 figure |
| --- | --- | --- |
| 401(k) elective deferral | $23,000 | $24,500 |
| Ordinary age-50+ catch-up | $7,500 | $8,000 |
| Ordinary age-50+ combined deferral | $30,500 | $32,500 |
| Defined-contribution annual additions, excluding catch-up | $69,000 | $72,000, subject to applicable compensation limits |

Source files: `apps/web/app/blog/2026-401k-contribution-limits/page.tsx:104`, `apps/web/components/calculators/Retirement401kCalculatorContent.tsx:59`. The old $23,000 figure also appears in the live 401(k) calculator guide. Correct the article, metadata, examples, FAQs, and related guides together, and address the separate age-60–63 catch-up rule where relevant.

References: [IRS 2026 announcement](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500), [IRS plan contribution limits](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits).

**Action:** Review year-sensitive finance content and engine assumptions systematically. Other constants labeled 2026 in salary and estate-tax code merit a separate correctness review; this audit does not certify them. Add primary sources, substantive review dates, methodology, and identifiable authors/reviewers with relevant experience. Google emphasizes accuracy and trust, especially for subjects affecting financial stability and health, in its [helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). This is a documented accuracy defect and plausible trust concern, not proof of a specific ranking penalty.

### 4. Medium: duplicate brand text makes titles repetitive

99 of 134 sitemap pages have “CalQuanta” twice in the live title. Example:

`Finance Calculator (TVM) 2026 | Free Online Calculator | CalQuanta | CalQuanta`

Source: the root template in `apps/web/app/layout.tsx:27` appends the brand to titles already containing it, including `apps/web/data/seo.ts:78` and state metadata. Some blog pages have the same issue.

**Action:** Let the root template append the brand once; use absolute titles only where intended. Prefer useful page-specific wording, such as `TVM Calculator: PV, FV, Payments & Interest | CalQuanta`. Add a year only where the page depends on that year's rules. Long titles are a snippet clarity issue; there is no universal 65-character indexing cutoff. Title cleanup is not sufficient to solve the indexing problem.

### 5. Medium: sitemap lastmod values reflect builds rather than meaningful edits

`apps/web/app/sitemap.ts:18`, `:25`, and `:39` use `new Date()` for static pages, tools, and states. The live snapshot places 93 URLs at essentially the same 25 August 2026 build timestamp. The issue is build-derived dates, not dates changing on every live request. Blog lastmod is copied from publication date, which cannot represent later changes reliably.

**Action:** Track actual significant content changes or omit lastmod when unknown. Keep only preferred indexable URLs. The current sitemap already has no duplicate URLs or redirecting URLs. Raising priority or changefreq will not fix indexing; Google ignores those values. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

### 6. Lower: trust, topical focus, headings, and schema cleanup

- `apps/web/components/landing/TrustStats.tsx` hardcodes 50,000+ users and 1.2M+ calculations; the About page says millions trust the site daily. Verify these claims against evidence and remove or revise any unsupported claims. The repository alone cannot establish whether they are true.
- The About page and articles mostly identify the organization/team rather than a named subject expert. Add real ownership, an editorial policy, support/contact information, and appropriate methodology/reviewer details.
- A World Cup streaming/app-download article is unrelated to the site's calculator purpose. Review its usefulness and reasons for inclusion; one off-topic page does not prove a sitewide penalty.
- The shared footer uses an h1 for the brand (`apps/web/components/landing/Footer.tsx:14`). 132 sitemap pages have two h1 elements. Change this branding to a span or paragraph and give the directory a real page heading. Multiple h1s alone are not an indexing block.
- Homepage SearchAction points to `/search?q=...`, which returned 404. Point it at working search behavior or remove it. This is schema accuracy cleanup, not an indexing fix.
- Several tool pages emit two SoftwareApplication descriptions. Consolidate into one consistent entity and ensure FAQ markup matches visible FAQ content. Do not add invented reviews or ratings. Rich results are not guaranteed.

## Positive checks

- 134 sitemap URLs: 36 tools, 51 state pages, 41 articles, and 6 static/index pages.
- All returned HTTP 200, without redirects, noindex directives, or canonical mismatches at audit time.
- robots.txt permits public crawling and lists the correct www sitemap; only `/api/` is disallowed.
- All sitemap pages have titles and descriptions.
- Tested calculator/article pages contain readable content in the original HTML; the directory is the specific exception found.
- A deliberately nonexistent page returns 404 with noindex rather than a soft-404 200.
- Bookmarks correctly uses noindex and is absent from the sitemap.
- The shared OG image returns 200.

## Recommended order and measurement

1. Fix server rendering of the directory and its crawlable links; clean up the title template.
2. Correct 2026 financial facts throughout related content and audit year-dependent engine assumptions. Add primary references and genuine review details.
3. Improve a few priority state pages with substantive local value; review the rest before any consolidation decision.
4. Correct lastmod handling and secondary heading/schema issues.
5. In Search Console inspect a representative calculator, article, and state URL using the www version. Record last crawl, fetch/indexing permission, user-declared and Google-selected canonicals when available, and rendered content. Check Manual Actions and Security Issues as diagnostic reports, not because this audit found a penalty.
6. After deployment, submit the canonical sitemap if necessary and request indexing for a small number of substantially improved priority pages. Monitor subsequent crawls and indexing; repeated validation requests cannot force inclusion.

For low clicks, export Search Console Performance data by page and query for the last three months and the preceding comparable period, including clicks, impressions, CTR, position, device, and country. Separate pages with no indexing/impressions from indexed pages with weak rankings and from visible pages with low CTR. The screenshots do not provide this information, so this audit cannot attribute low clicks to a specific title, keyword, or position. Backlinks, actual search demand, competitive rankings, and field Core Web Vitals were not measured. No recovery timeline or indexing guarantee is supported.

## Reproducibility and limitations

- `crawl.json`: timestamped per-URL responses, metadata, initial-HTML text and links, and schema type extraction.
- `sitemap.xml`: the live sitemap snapshot.
- `crawl.mjs`: dependency-free public crawler; rerun from the project root using `node docs/seo-audit/crawl.mjs`. It overwrites the snapshots, requests five URLs concurrently, and requires network access.

This is an HTTP/initial-HTML audit, not a browser-rendered performance or Googlebot-log audit. JavaScript-rendered content can differ. The crawler uses lightweight HTML extraction rather than a full DOM parser; counts are diagnostics, not Google scores. Current live responses do not establish historical behavior or Google's selected canonical/index status. The audit date uses the user's Asia/Dhaka timezone; timestamps in the data use UTC.
