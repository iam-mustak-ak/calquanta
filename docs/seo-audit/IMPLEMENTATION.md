# SEO fixes — 8 November 2026

The earlier audit files describe the pre-fix state. This implementation preserves the 134 original sitemap URLs, www HTTPS canonical targets, and existing domain redirects. No deployment or Search Console account changes were made.

## Implemented

- `/tools` now renders the calculator directory on the server, including all calculator anchors before JavaScript. Query filtering remains available at the same address. Filter/search variants retain the `/tools` canonical.
- The day-of-week calculator now renders its heading, explanation, and inputs before hydration instead of a blank block.
- Shared tool titles describe the actual task and append the brand once. Removed duplicated brand suffixes from article/legal/bookmark/not-found titles. The homepage title and heading now clearly describe the calculator collection.
- Added visible breadcrumbs and matching BreadcrumbList data to every tool and state route. Combined duplicate application entities, changed calculator FinancialProduct markup to application markup, and removed mortgage FAQ markup that did not match the displayed questions.
- Corrected SearchAction to use working `/tools?q=...` search and fixed the retirement-calculator anchor pointing to a nonexistent route. Existing destination URLs were retained.
- Added explicit calculator-to-guide relationships, visible article publication/update dates, guide-to-calculator links, and links to the calculator methodology. Used existing article URLs.
- Sitemap dates no longer reset with every build. Unknown modification dates are omitted; articles use stable publication dates or explicit substantive update dates. Article structured data uses the same date registry.
- State mortgage pages include worked 20%-down examples, component cost tables, interest-rate/tax sensitivity, and purchase questions. Existing preset values are honestly labeled illustrative assumptions rather than unsupported current averages. They remain editable and are not presented as lender quotes.
- Added methodology/assumptions to About and primary IRS/SSA/BLS/CFPB references beside corrected guidance. Removed unsupported homepage traffic/calculation counts.
- Corrected verified 2026 salary brackets, standard deductions, Social Security wage cap, estate exclusion, retirement/IRA contribution guidance, income phase-out starting points, and associated article examples. Removed the unverified 2027 estate option rather than inventing a current limit.
- Corrected the CPI value assigned to the wrong year, added verified 2023–2025 annual averages, removed a projected 2026 figure from historical mode, and corrected the article's historical example.
- Passwords are generated only on explicit user action, rather than being embedded in cached static HTML. Stable explanation/settings remain server-rendered.
- Deferred PDF library loading until an export is requested.
- Updated Next.js, matching integrations, and compatible transitive dependencies; removed unused Zod. Final production package audit reports zero known advisories at the check time.
- Added web/UI coverage to the root Turbo typecheck task and added financial and production-HTML regression checks.

## Verification

Final result: the fresh Next.js 16.4.1 build passed; all seven workspace typecheck tasks passed; the financial regression examples passed; and production SEO checks passed for all 134 original sitemap pages. The final production audit reported zero known advisories. Lint completed with zero errors and 59 warnings (primarily pre-existing unused imports and Hooks findings).

Evidence files record the actual runs:

- `build-fixed.log`: fresh production build with the updated framework; fonts require network access.
- `check-types-final.log`: workspace typechecks, including web and UI.
- `lint-after.log`: lint run; legacy warnings remain and should not be mistaken for clean lint coverage.
- `seo-regression.log`: production-page checks, including canonical preservation against `crawl.json`, unique brand titles, one primary heading, application schema, server directory anchors/search, sitemap URLs, and HTTP 404 behavior.
- `dependency-audit-final.json`: final production registry advisory scan.
- `scripts/verify-finance.cjs`: independent expected-result checks for the corrected tax constants and CPI example; run with `pnpm test:finance`.

Run `pnpm build`, start production with `pnpm --filter web start --port 3101 --hostname 127.0.0.1`, and run the production checks against it. In PowerShell:

```powershell
$env:SEO_TEST_ORIGIN = 'http://127.0.0.1:3101'
pnpm test:seo
```

The SEO verifier uses the original `docs/seo-audit/crawl.json` as the URL/canonical baseline. Preserve that baseline rather than replacing it with a new live crawl before verification.

## After deployment

1. Confirm the same sitemap at `https://www.calquanta.com/sitemap.xml` has Success status in Search Console. Retain successful existing submission; no Change of Address is needed.
2. Inspect the www versions of `/tools`, a priority calculator, a corrected article, and a state page. Use Test live URL and View tested page to confirm the updated content and links.
3. Request indexing for a small number of substantially improved pages, including `/tools`. Intentional HTTP/non-www redirects should remain redirects and do not need repeated fix validation.
4. Compare subsequent page/query impressions, clicks, CTR, and positions against a pre-deployment three-month export. Inspect Google-selected canonicals where available and watch for new crawls. There is no guaranteed indexing or ranking timeline.

## Remaining work requiring real evidence

Search Console account reports, actual query demand, field Core Web Vitals, competitors, and backlink quality were not measured. Real state/county housing/tax/insurance datasets and dated local guidance would make state pages more useful than calculation scenarios alone. Add named expert reviews only when real reviewers have performed them. The unrelated streaming article remains at its current URL and canonical; topical/editorial decisions should consider its actual traffic and purpose.

These changes address verified technical and content weaknesses. They do not prove Google's original reason for excluding a page, guarantee rankings, or replace ongoing editorial maintenance. Historical engine defects outside the SEO/financial-data fixes remain documented in the earlier repository review.
