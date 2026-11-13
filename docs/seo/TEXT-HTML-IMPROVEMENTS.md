# Text-to-HTML warning: implementation and verification

Date: 14 November 2026. Work completed in the repository; no production deployment or Semrush rerun performed.

## What was addressed

The screenshots report 94 pages at or below Semrush's 10% threshold. The list includes calculators, state pages, homepage, legal/about pages, the blog index, two articles, and six directory filters. This is a text-density diagnostic, not evidence that a page is blocked from indexing. Google's guidance does not prescribe a minimum word count. References: [Semrush issue definitions](https://www.semrush.com/kb/542-site-audit-issues-list), [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

The measured HTML included repeated SVG paths, long repeated utility-class strings, and Next.js serialization/hydration data. Many calculator FAQ answers were serialized as component data but missing from the actual response DOM until their accordion was opened.

Implemented:

- Replaced repeated decorative Lucide icon paths with references to a shared 32,720-byte SVG sprite. The paths retain their original geometry, stroke defaults, color inheritance and Lucide license. The browser can reuse one resource instead of downloading the paths repeatedly inside pages. Interactive charts and calculator logic remain intact.
- Extracted eight repeated utility groups into shared CSS with descriptive class names. This reduces both HTML attributes and their copies in Next.js page data without rewriting the layout.
- Converted editorial calculator FAQs and homepage FAQs to native details/summary disclosures. Answers are present in initial HTML, disclosures work without JavaScript, and multiple answers can remain open for comparison. Focus styles and native keyboard interaction are retained. This change does not replace the reusable Radix component elsewhere in the UI.
- Added a concise homepage guide that explains which calculator subject to choose, practical input checks, and limitations. It links to all six existing directory sectors. Corrected the unsupported “40+ financial calculators” wording to describe the actual subjects.
- Kept Next.js runtime data required for hydration/navigation. No runtime scripts were stripped, no duplicate filler was added to legal/state pages, and structured-data fixes and canonical URLs were preserved.
- Repaired the SEO verifier's reference to a deleted historical audit file. Canonical expectations now live in a dedicated 138-URL test fixture under scripts/fixtures, independent of disposable audit reports.

## Measured results

Before/after use production webpack output from the same project before and after these changes. Sizes below are decompressed response HTML, not transferred Brotli size. The snapshot covers 140 generated HTML files, including nonindexable utility/error output; the dynamic directory is measured separately. These counts differ from Semrush's 95-page crawl sample.

Total generated HTML decreased from **14,387,908 to 12,518,783 bytes: 13.0% less**, saving 1,869,125 bytes across the snapshot. Existing readable text was retained; calculator FAQ answers add useful response-DOM text that was previously absent.

| Route | Before HTML bytes | After HTML bytes | Approximate text ratio before → after |
| --- | ---: | ---: | ---: |
| Homepage | 58,695 | 59,943 | 5.05% → 7.70% |
| About | 65,141 | 55,732 | 4.59% → 5.36% |
| Blog index | 278,804 | 240,245 | 4.62% → 5.36% |
| Privacy policy | 42,833 | 38,449 | 4.88% → 5.44% |
| Mortgage calculator | 137,093 | 120,289 | 6.12% → 7.98% |
| Alabama mortgage | 147,618 | 130,813 | 7.06% → 8.89% |
| Age calculator | 74,580 | 59,384 | 4.66% → 7.24% |
| Compound-interest guide | 79,450 | 67,654 | 8.09% → 9.50% |

Homepage HTML grows by 1,248 bytes because of the new calculator-selection guidance; extracted text grows from 2,965 to 4,613 bytes. All other listed routes shrink.

## What remains

**This does not establish that all 94 Semrush warnings are cleared.** Using our documented approximate parser, generated pages at or below 10% decreased from 136 to 127 out of 140. Many pages remain below that tool threshold because interactive Next.js pages need runtime/serialization markup. The parser counts text within closed details, excludes script/style/SVG contents, and does not reproduce Semrush's proprietary visibility/text extraction. Its ratio is an engineering comparison, not a substitute for a fresh Semrush audit.

Further improvements should follow measured rendering/performance bottlenecks and actual missing user information. Removing hydration data, hiding widgets from crawlers, or padding pages solely to exceed 10% would damage the product or content quality. Legal copy and factual state guidance were not expanded without a substantive need or supporting sources. No new indexing directives were added to directory filters to hide this warning.

## Verification

- Final Next.js webpack production build passed, including TypeScript checking and page generation. Existing server-render Recharts dimension warnings remain.
- Lint of app/components passed with zero errors before the final type-only card-prop adjustment; scoped lint was repeated for those two files afterward.
- SEO regression checks passed for all 138 sitemap URLs, including WebPage markup and breadcrumbs on 87 calculator/state pages, canonical preservation, headings, titles, sitemap, directory search and 404 behavior.
- Additional HTML checks passed: text preservation against the baseline; 2,025 SVG references resolve to actual symbols; server-rendered native FAQ answers verified on 84 pages.
- Local production HTTP checks passed for /tools and each of education, finance, health, science, tech and time filters. All returned 200 with calculator anchors and no client-render bailout marker. The SVG sprite returned 200 with an SVG content type.
- No interactive browser, screenshot, field Core Web Vitals or Semrush-account validation was performed. The deployment should include a visual smoke test of icons, native FAQ keyboard behavior, and light/dark layouts.

After deployment, rerun Semrush and compare the same crawl settings and URL set. Inspect any remaining page for real missing explanations or excessive markup rather than treating the ratio alone as a content-length target.

## Reproduction and maintenance

Run the standard production build and local-server SEO verification. The default builder encountered an environment-specific Turbopack CSS-worker problem earlier in this chat; verification used `pnpm --filter web exec next build --webpack` without altering the configured build command.

Measure a build with `node scripts/measure-html-payload.mjs docs/seo/html-payload-after.json`, then run `node scripts/verify-html-payload.mjs`. The recorded before snapshot should remain stable when comparing this change.

The generated icon wrapper/sprite are committed assets. After introducing new icon imports from the wrapper, run `node scripts/generate-content-icons.cjs`; it discovers named imports and regenerates the sprite and exports. Source imports with custom aliases or Lucide-specific component types can continue to use Lucide directly. Do not edit generated files manually.

Evidence: html-payload-before.json, html-payload-after.json, directory-payload-after.json. The HTML parser is documented in scripts/measure-html-payload.mjs.
