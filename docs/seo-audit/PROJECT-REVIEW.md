# Repository-wide review and Search Console actions

Implementation follow-up: [completed SEO fixes and verification](IMPLEMENTATION.md). This review records the pre-fix state; use the follow-up for current implementation status.

Reviewed 8 November 2026, Asia/Dhaka. Extends [the live SEO audit](README.md). No application source, URLs, canonicals, redirects, dependencies, or deployment settings were changed. Added files are audit evidence and diagnostic scripts.

## Scope and architecture

This is a pnpm 10.4.1 / Turborepo 2.8.10 workspace with one Next.js App Router application (`apps/web`, Next 16.1.6 / React 19), five TypeScript calculator-engine packages, shared UI, and shared ESLint/TypeScript configuration. There are 85 page route files; the mortgage dynamic route generates 51 state/DC pages. The live sitemap has 134 URLs.

The monorepo structure is appropriate and does not itself explain Google exclusions. Shared source packages are transpiled by Next.js through `transpilePackages`. Interactive client components can retain server-rendered headings, explanations, and links. There is no need to flatten the monorepo, rename routes, or make the whole app dynamic.

Review covered workspace/task/dependency configuration, route and metadata patterns, five engine packages, UI/providers, internal links, content/schema patterns, and targeted correctness probes. It does not certify every calculation or interaction. Private Vercel settings, current Search Console account state, browser hydration, field performance, and every possible calculator input were not tested.

## Verification

| Check | Result | Evidence |
| --- | --- | --- |
| Web TypeScript | Passed | `pnpm --filter web typecheck` |
| Five engine TypeScript checks | Passed | `check-types.log` |
| Workspace lint | Completed; 60 web warnings, no errors | `lint.log` |
| Default Turbo build | Passed via cache | `build.log` |
| Forced fresh build, restricted network | Failed at Google font downloads | `build-fresh.log` |
| Forced fresh build with network | Passed; 140 generated framework/page/metadata outputs | `build-fresh-network.log` |
| Targeted engine probes | 8 pass, 7 fail across 15 checks | `engine-checks.json` |
| Production dependency audit | 73 advisories: 4 critical, 25 high, 34 moderate, 10 low | `dependency-audit.json` |
| Live sitemap crawl | 134 returned 200, self-canonical, indexable directives | `crawl.json` |

Engine checks execute actual modules with TypeScript transpilation in memory; the script records failures without a nonzero exit code. Seven failed checks represent several issue families, not seven SEO causes. Advisory counts concern dependency versions, not proven exploitability or compromise.

## Priority findings

### 1. High: patch production dependency vulnerabilities

Installed Next.js 16.1.6 is covered by multiple advisories, including four critical reports. Other reported packages include DOMPurify, PostCSS, sharp, nanoid, fflate, baseline-browser-mapping, source-map-js, and zod. The audit JSON records dependency paths and patched ranges.

Representative project advisories: [SVG image-optimization RCE](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [typed-array use-cache RCE](https://github.com/advisories/GHSA-673q-mjm6-r5xr), and [Server Components denial of service](https://github.com/advisories/GHSA-q4gf-8mx6-v5v3). Some require features or hosting conditions not established here; a Windows-hosting advisory does not establish exposure on Vercel. The first two list fixes in 16.4.1, but assess the complete current advisory set before selecting a compatible patched release.

Action: update compatible production packages/transitive dependencies through a reviewed lockfile change, rerun the audit, typechecks, build, and calculator checks. No URL changes are needed. This is a security/maintenance priority, not a demonstrated indexing cause.

### 2. High SEO: the tools directory depends on client rendering

Both the live response and freshly generated `.next/server/app/tools.html` contain the client-rendering bailout and loading placeholder, without directory main content. The original response has shared navigation/footer anchors rather than the full calculator listing. `ToolsBrowser` uses `useSearchParams` within a Suspense boundary around the listing.

Action: server-render the default directory, heading, and named calculator anchors; layer client filtering on top. Preserve `/tools` and all calculator paths. Do not simply remove Suspense without designing the rendering change. [Next.js documents this behavior](https://nextjs.org/docs/app/api-reference/functions/use-search-params). This creates JavaScript dependence; it does not prove Google cannot render the page.

### 3. High correctness: obsolete financial constants labeled 2026

| Item | Current project | Official 2026 value |
| --- | --- | --- |
| Single standard deduction | $15,000 | $16,100 |
| Social Security wage cap | $168,600 | $184,500 |
| Federal estate exclusion | $13,610,000 | $15,000,000 |
| 401(k) employee limit in article/guidance | $23,000 | $24,500 |

Locations: `packages/financial-engines/src/salary-calculator.ts:88`, estate-tax calculator line 39, and the retirement content identified in the original audit. Salary bracket boundaries, other filing-status deductions, and the hardcoded 2027 estate exclusion also require review.

Action: use sourced year-keyed constants, correct UI/article examples together, record real review dates, and add independent expected-result checks. Sources: [IRS deductions/brackets/estate exclusion](https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers), [SSA wage cap](https://www.ssa.gov/oact/COLA/cbbdet.html), [IRS 401(k) announcement](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500).

### 4. High product concern: passwords generated into static HTML

`apps/web/components/calculators/PasswordGenerator.tsx:82` initializes state with random passwords. The route is statically prerendered, and generated HTML contains password text. Initial examples therefore come from build output, rather than being guaranteed fresh per-visitor browser values. Hydration runs random initialization again, creating a likely server/client mismatch; browser hydration was not directly tested.

Action: retain server-rendered heading/guidance/settings but initialize passwords after mounting or on an explicit Generate action. Do not present cached build-time examples as freshly generated passwords. Verify across visits. This does not imply stored user passwords were exposed.

### 5. Medium SEO: state-page value, metadata, and a broken link

- **51 similar mortgage state pages:** Same content and FAQs with state names and assumptions substituted. Preserve existing paths and self-canonicals; add sourced, dated local details and worked examples. No blanket deletion, noindex, consolidation, or redirect is proposed.
- **99 repeated-brand titles:** The root template appends CalQuanta to titles already containing it. Fix metadata, keeping URLs.
- **Build-derived dates:** Sitemap lastmod uses `new Date()` for most route groups. Three retirement articles also use `datePublished: new Date().toISOString()` despite stable registry dates. Use actual publication/significant-edit dates.
- **Verified 404 anchor:** `apps/web/app/blog/ultimate-age-calculator-guide/page.tsx:341` links to `/tools/retirement-401k-calculator`. Correct the anchor to the existing `/tools/401k-retirement-calculator`. This fixes a mistaken link without changing the calculator URL.
- **Secondary cleanup:** Footer branding uses h1, SearchAction targets nonexistent `/search`, and some pages duplicate SoftwareApplication schema. See the original audit. These are smaller issues, not a reason to redesign the site.

### 6. Medium correctness: reproduced engine defects

| Issue | Actual result | Expected behavior |
| --- | --- | --- |
| Mortgage/simple-loan month-end dates | Starting 31 January 2026 yields 3 March then 31 March | A conventional monthly schedule should clamp to 28 February then 31 March |
| IPv4-mapped IPv6 parsing | `::ffff:192.0.2.1/128` becomes `0:0:0:0:0:0:ffff:192` | Preserve embedded bits: `0:0:0:0:0:ffff:c000:201` |
| Fractional CIDR validators | Accept 24.5 and 64.5 | Require integer prefixes; ordinary UI dropdown use limits exposure |
| Unicode binary round trip | Emoji becomes corrupted text | Define and implement encoding, e.g. UTF-8 |
| Ignored compounding frequency | Annual 12% on $1,000 for one year yields $1,126.83 | Honor annual input ($1,120), or narrow API to monthly |

Locations: mortgage line 235; simple-loan line 91; auto-loan has the same setMonth pattern at line 110; IP helpers lines 52, 59, 145; binary text converter line 1; compound-interest implementation line 36. The compound-interest UI currently requests monthly only, so that probe demonstrates an API issue rather than a UI error. Loan dates need an explicit date convention if different behavior is intended.

Run `node docs/seo-audit/engine-checks.cjs` to reproduce. Basic zero-interest mortgage, standard IPv4 subnet, ordinary birthday age, calendar-date addition, BMI, speed, and temperature arithmetic passed. These are targeted checks, not complete engine certification.

### 7. Medium engineering: inconsistent quality gates

- Turbo defines `check-types`; engines implement it, but web calls its script `typecheck`, so Turbo skips web. UI has no typecheck script. Align names and add one root command covering all relevant packages. Web was independently checked and passed here.
- Shared ESLint enables `eslint-plugin-only-warn`, and web lint has no maximum-warning threshold. It succeeded with 60 warnings, including Hooks findings, unescaped entities, and unused code. Review substantive findings before tightening gates. A closure declared below an effect is not automatically a runtime crash.
- No existing test suite/test task or checked-in CI workflow was found. Add meaningful engine regressions and production-HTML checks for directory anchors/canonicals.
- Financial engines is a web devDependency despite shipped imports. The current build bundles it successfully; move it alongside runtime workspace dependencies for consistent installation/build expectations.
- Engine lint config files use ESM syntax without explicit package module type, producing Node warnings. Align configuration deliberately; blindly changing package type can affect resolution.

### 8. Lower: performance, current-date defaults, and analytics follow-up

- PDF libraries load at module scope via `apps/web/lib/exports.ts`; evaluate loading export code on demand. No field Core Web Vitals regression was measured.
- Date calculators use UTC `new Date().toISOString()` for today. Static output can preserve build-time defaults, and UTC may differ from the visitor's calendar date. Initialize local current dates after mounting while preserving stable content.
- Confirm deployed GA/GTM IDs and avoid duplicate page views if GTM already sends GA events. Duplication was not demonstrated. Turbo automatically infers `NEXT_PUBLIC_*` for Next.js, so absent explicit env declarations alone do not prove a cache problem. [Turbo environment documentation](https://turborepo.com/docs/crafting-your-repository/using-environment-variables).
- Google fonts require network access during fresh builds. The network-enabled build passed; the earlier failure was an environment restriction, not a confirmed application build defect.

## Google Search Console: now

1. Use the existing Domain property or existing `https://www.calquanta.com/` URL-prefix property. A Domain property combines protocols/subdomains, so expected HTTP/non-www redirects can appear there. No new property is required if existing coverage is sufficient.
2. In **Sitemaps**, verify `https://www.calquanta.com/sitemap.xml` is submitted with Success status. Submit if absent; retain it if successful. Do not repeatedly delete/re-add it. Counts need not update immediately. [Sitemaps report guide](https://support.google.com/webmasters/answer/7451001?hl=en).
3. Inspect exact www versions of `/tools`, `/tools/finance-calculator`, `/tools/bmi-calculator`, `/tools/ip-subnet-calculator`, and `/tools/mortgage-calculator/connecticut`. Record index status, last crawl, permissions, and declared/Google-selected canonicals when available. Include one indexed page for comparison.
4. Use **Test live URL → View tested page** to inspect HTML, screenshot, and resources. Check whether the calculator directory and links appear after Google's rendering. A successful live test does not establish indexing or predict Google's canonical choice. [URL Inspection guide](https://support.google.com/webmasters/answer/9012289/).
5. Check **Manual Actions**, **Security Issues**, and **Removals** once for unexpected restrictions. This audit found no evidence of a penalty, hack, or removal request.
6. Export **Performance → Search results** for three months and a comparison period, by page/query with clicks, impressions, CTR, position, country, and device. Export the affected crawled/not-indexed examples too. This separates index exclusion from weak rankings and low CTR.

## Google Search Console: after deployment

1. Retest the same URLs and confirm changed HTML/canonical/schema.
2. Request indexing for a small set of substantially improved canonical pages, not unchanged states or redirect aliases.
3. Keep the same sitemap URL, with accurate update dates. Resubmit once for substantial sitemap changes if needed; otherwise let Google recrawl it normally.
4. Check weekly for new crawls, indexing changes, and impressions/clicks. No recovery timeline or indexing guarantee is supported.
5. Use Validate Fix after correcting a real unwanted exclusion. Intentional redirect sources should remain excluded.

Preserve HTTPS www, every tool/blog/state path, existing canonical choices, and apex-to-www permanent redirects. Do not use Change of Address, remove good pages, or noindex states as a blanket remedy. Correcting a broken anchor to an existing route is not a migration.

## Implementation order

1. Patch affected dependencies, then verify compatibility and audit results.
2. Server-render the tools directory; fix repeated titles, broken anchor, and metadata dates.
3. Correct financial constants/content and password initialization; add regression coverage.
4. Fix reproduced engine defects and align monorepo checks.
5. Improve existing priority state pages and article sources without changing routes.
6. Deploy, then perform the Search Console post-deployment checks.

Search Console cannot repair rendering, content accuracy, or calculator bugs. None of these findings alone proves Google's reason for excluding a particular URL.
