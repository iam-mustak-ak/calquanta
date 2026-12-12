# CalQuanta SEO audit and growth plan — December 2026

Goal: **5,000 active users a month**. Source data: Google Search Console and Bing Webmaster Tools (read on 12 Dec 2026, last 90 days / 3 months), live Google results pages, and public keyword-tool snippets. Search volumes from third-party tools are rough estimates; check them in Google Keyword Planner or Semrush before relying on them.

## 1. Where the site stands

| Metric | Google (90 days) | Bing (3 months) |
|---|---|---|
| Clicks | 199 (~66 a month) | 0 |
| Impressions | 118,000 | 56 |
| Average CTR | 0.2% | 0% |
| Average position | 26.1 | — |
| Pages indexed | 83 of 199 known | 128 |
| Backlinks shown | — | none |

To reach 5,000 users a month from search, the site needs roughly **75× today's clicks**. Impressions are already healthy (≈40,000 a month), so the job is mainly to **rank higher on queries Google already shows us for** and to **get the rest of the site indexed**.

### Pages that get the impressions

| Page | Clicks | Impressions | Avg. position |
|---|---|---|---|
| /tools/date-calculator | 123 | 65,375 | 26.4 |
| /tools/time-calculator | 56 | 33,003 | 23.7 |
| /tools/tip-calculator | 5 | 8,008 | 7.9 |
| /tools/ideal-weight-calculator | 0 | 2,094 | 13.1 |
| /tools/personal-loan-calculator | 0 | 1,331 | 54.7 |
| /tools/home-affordability-calculator | 0 | 1,104 | 71.2 |

Two pages produce ~85% of impressions. Finance pages (mortgage, 401k, Roth, loans) sit at positions 50–90: these are the most competitive queries on the web and need backlinks before they can move.

### Queries already close to page 1 (the quickest wins)

| Query | Impressions | Position |
|---|---|---|
| time arithmetic calculator | 44 | 4.9 |
| time calculator add minutes | 161 | 6.0 |
| tip calculator | 5,702 | 6.2 |
| date countdown calculator | 47 | 6.8 |
| calendar calculator 2026 | 223 | 7.1 |
| time calculator add hours and minutes | 59 | 7.5 |
| date calculator 2026 | 428 | 8.4 |
| how to calculate tip | 2,066 | 8.6 |
| time and date calculator | 569 | 9.0 |
| time calculator | 5,620 | 9.7 |
| time duration calculator | 358 | 10.5 |

"Tip calculator" at position 6 with a 0.09% CTR means people get their answer from Google's own tip widget and the "People also ask" box ("How to calculate a 15% tip?", "How much is a 20% tip for $90?"). Winning these clicks needs content that answers those questions directly and earns a featured snippet.

## 2. Competitors on our main queries

| Query | Who ranks on top | Why they win |
|---|---|---|
| time calculator | calculator.net, CalculatorSoup, Redcort, timeanddate, calculatehours | Domains 15–25 years old with very large backlink profiles |
| how to calculate tip | Google widget, calculator.net | Instant answer + exact "Tip Calculator" title |
| date calculator | timeanddate, calculator.net | Same; timeanddate dominates anything with dates |

Public keyword-tool snippets put "time calculator" at roughly 135,000–177,000 searches a month (estimate). Ahrefs (June 2025) estimated calculator.net at ~27M visits a month. We will not out-rank these sites on head terms without links, but **positions 3–8 on head terms plus the long tail are enough for 5,000 users**.

## 3. Issues found and what was done

| Issue | Status |
|---|---|
| Tip, time and date pages targeted narrow phrases ("tip and bill split calculator", "time duration calculator", "add or subtract days from a date") instead of what people search | **Fixed** — titles, H1s, descriptions and keywords now lead with "Tip Calculator", "Time Calculator", "Date Calculator" |
| Tip page did not answer "how to calculate a 15% / 20% tip" | **Fixed** — added a mental-math section and a 15/18/20/25% tip chart |
| Bing re-reads the sitemap rarely (last read 26 Nov) | **Fixed in code** — `pnpm seo:indexnow` submits the sitemap to IndexNow (Bing, Yandex and others) after each deploy |
| **Last deploy blocked on Vercel** (5 Dec, "commit author did not have contributing access"; Hobby plan) — the live site is still the 25 Nov build, so the IndexNow key file is not live | Needs a successful deploy. The next push from your machine should deploy, see section 5 |
| 57 pages "Crawled – currently not indexed" (includes body-fat, inflation, student-loan, IP subnet, password generator, many blog guides and most state mortgage pages) | Needs content work and links, see plan |
| 32 pages "Discovered – currently not indexed" | Normal for a young site; improves with internal links and authority |
| 51 state mortgage pages, most not indexed | Likely seen as near-duplicates. **Your decision:** make each state page clearly unique (local taxes, insurance, programs, median prices) or noindex/consolidate the weakest ones |
| 2× 404 for old font files, `/bookmarks` noindex, filter URLs canonicalised, apex/http redirects | Expected behaviour; no action |
| Core Web Vitals | Not enough real-user data yet |
| Bing: 128 pages indexed but only 56 impressions; no backlinks | Authority problem, see plan |

## 4. Plan to 5,000 users a month

**Weeks 1–2: get the existing work seen**
1. Push and confirm the Vercel deploy succeeds; then run `pnpm seo:indexnow`.
2. In Search Console, request indexing for the 10 new tools and the three retargeted pages. Resubmit the sitemap in both consoles.
3. Watch the "Crawled – not indexed" list for the new pages.

**Weeks 2–6: win the near-page-1 queries**
4. Apply the tip-page treatment to the time and date calculators: a short "how to add hours and minutes" worked example with a minutes-to-decimal-hours table, and a "how to count days between dates" section with examples.
5. Target "calendar calculator", "date calculator 2026/2027" and "date countdown calculator" by linking the date tools to each other with those words, and mention the current year in content (not the title) so it does not go stale.
6. Add FAQ answers that copy the exact "People also ask" questions for each top page.

**Months 1–3: authority (the main blocker)**
7. Get 20–40 real links: submit to tool directories (AlternativeTo, Product Hunt, Indie Hackers "show" posts, free-tools lists), answer real questions on Reddit/Quora with a link only where it helps, and offer the calculators as embeddable widgets with a credit link.
8. Publish 2–3 data pieces that people cite (for example "2027 tax brackets in one table", "state sales tax rates 2026"), since those earn links naturally.

**Months 2–6: grow the long tail with genuinely different pages**
9. Build the next tools from `NEW-TOOL-IDEAS-2026-12.md`, prioritising time/date and everyday math, where the site already has traction.
10. Fix thin pages before adding more: every tool page should have a worked example, a table or chart, and FAQs that answer real queries (the new tools already follow this pattern).

**Expected outcome (estimate):** moving the date, time and tip calculators into positions 3–6 alone would turn today's ~40,000 monthly impressions into roughly 2,000–3,000 clicks a month; indexing the remaining tools and the long-tail work supplies the rest. Realistic timeline: 3–6 months, depending mostly on links.

## 5. Deploy note

The 5 Dec commit was blocked because Vercel's Hobby plan only deploys commits authored by the account owner in a private repo; that commit shows a different author avatar than the ones that deployed. The local commits use the same author email as the commits that deployed fine, so a push should deploy. They also carry a `Co-Authored-By: Claude` trailer; if Vercel blocks the deploy because of it, use **Redeploy** on the latest deployment in Vercel, or deploy with the Vercel CLI.
