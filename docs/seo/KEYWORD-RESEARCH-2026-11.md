# CalQuanta keyword research and 30-day growth plan

Research completed November 20, 2026. Search Console figures cover finalized Google Web Search data from August 19 through November 17, 2026. Site results are worldwide. The US is the first market for localized examples and holiday coverage because it contributed 10,805 impressions and 10 clicks, the largest country totals in the export. [CalQuanta Search Console performance](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Acalquanta.com)

## What to do first

Improve the existing Date Calculator, investigate the Tip Calculator’s sudden visibility drop, then build a Business Days Calculator. These are the strongest combination of observed traffic, defined search intent, and work the site can reuse.

| Metric | Clicks | Impressions | CTR |
| --- | ---: | ---: | ---: |
| Site, Aug 19–Nov 17 | 21 | 23,025 | 0.09% |
| Site, Oct 21–Nov 17 | 14 | 18,397 | 0.08% |
| Site, Sep 23–Oct 20 | 5 | 3,156 | 0.16% |
| Date Calculator, Aug 19–Nov 17 | 15 | 10,730 | 0.14% |
| Tip Calculator, Aug 19–Nov 17 | 5 | 8,007 | 0.06% |

| Seven-day period | Date Calculator impressions | Tip Calculator impressions | Site clicks |
| --- | ---: | ---: | ---: |
| Oct 21–27 | 2,157 | 0 | 3 |
| Oct 28–Nov 3 | 1,545 | 1,917 | 3 |
| Nov 4–10 | 1,586 | 6,089 | 7 |
| Nov 11–17 | 2,525 | 1 | 1 |

Tip drove a temporary impression spike. Its recent mobile baseline was 1,182 impressions, zero clicks and average position 11.1 versus 6,773 desktop impressions, five clicks and position 7.2. Inspect the production URL in Google Search Console for indexing, selected canonical, and rendered metadata. Compare query, country and device around November 8–11. Hold judgment on whether a snippet change helped until visibility returns. [Google’s traffic-drop troubleshooting guide](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [URL Inspection](https://support.google.com/webmasters/answer/9012289)

## Keywords with measured impressions

Each row reports the query on its observed landing page over the full period. Average position summarizes impressions across searches, devices and markets.

| Search query | Observed landing page | Clicks | Impressions | Avg. position | Decision |
| --- | --- | ---: | ---: | ---: | --- |
| tip calculator | `/tools/tip-calculator` | 5 | 5,702 | 6.2 | Diagnose visibility drop, then grow the tool page |
| how to calculate tip | `/tools/tip-calculator` | 0 | 2,066 | 8.6 | Put a worked example next to the calculator and link to the existing guide |
| date calculator 2026 | `/tools/date-calculator` | 3 | 415 | 7.1 | Keep the URL and add a relevant 2027 example |
| calendar calculator 2026 | `/tools/date-calculator` | 0 | 187 | 7.3 | Same tool and year-transition treatment |
| calendar 2026 calculator | `/tools/date-calculator` | 1 | 99 | 7.5 | Same tool |
| day calculator 2026 | `/tools/date-calculator` | 0 | 90 | 8.1 | Same tool |
| date calculator | `/tools/date-calculator` | 0 | 88 | 46.0 | Longer-term head term. Prioritize the add/subtract task |
| restaurant tip calculator | `/tools/tip-calculator` | 0 | 25 | 81.9 | Highlight existing tip presets and per-person results |
| tip percentage calculator | `/tools/tip-calculator` | 0 | 21 | 70.3 | Secondary term. Test reverse calculation after restoring baseline visibility |
| stylecraze ideal weight | `/tools/ideal-weight-calculator` | 0 | 1,728 | 8.2 | Exclude from target keywords. Searchers specified another brand |
| ideal weight calculator | `/tools/ideal-weight-calculator` | 0 | 14 | 26.5 | Low priority |
| broca index calculator | `/tools/ideal-weight-calculator` | 0 | 11 | 27.3 | Revisit if formula-specific demand grows and the tool can support it |

The Date Calculator had 38 reported query variants containing `2026` plus `calculator`, `counter`, or `count`. They recorded 969 impressions and five clicks. This supports testing 2027 wording on the evergreen URL. The 2027 head variants remain hypotheses. State mortgage expansion is lower priority for fast growth. The main mortgage tool recorded 113 impressions at position 58.2, and `mortgage calculator arkansas` recorded 16 impressions at position 66.6. The Speed Calculator’s 399 page impressions justify a small test, with limited attributable query evidence. [Search Console data and query filtering](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)

## Page and keyword plan

| Priority | Destination | Target searches | What to ship and why |
| --- | --- | --- | --- |
| 1 | [Date Calculator](https://www.calquanta.com/tools/date-calculator) | `add or subtract days from a date`, `date calculator`, `date calculator 2027`, `calendar calculator 2027` | Add one accurate 2027 example, 30/60/90-day controls, and links to the two-date and business-day tools. The existing page already adds calendar days, weeks, months and years. Timeanddate and DateMath both serve add/subtract intent. [Timeanddate](https://www.timeanddate.com/date/dateadd.php) · [DateMath](https://datemath.app/tools/date-calculator) |
| 2 | [Tip Calculator](https://www.calquanta.com/tools/tip-calculator) | `tip calculator`, `how to calculate tip`, `restaurant tip calculator`, `split bill with tip`, `tip per person` | Verify production status first. Surface the existing `15%`, `18%`, and `20%` presets and per-person total together on mobile. Put a worked example alongside the tool, such as an $80 bill at 20% split four ways, for a $16 tip and $24 per person. Pearson’s explicit tax handling is a feature to test if users need it. [Pearson](https://www.pearson.com/channels/calculators/tip-calculator) · [Calculator.net](https://www.calculator.net/tip-calculator.html) |
| 3 | Proposed `/tools/business-days-calculator` | `business days calculator`, `working days between dates`, `add business days to a date`, `business days calculator excluding holidays` | First new tool. Support both count and add modes, show whether the start or end date counts, and provide weekday-only and US federal holiday options with excluded dates listed. Link from Date Calculator and Date Duration. Results include established Timeanddate and focused utilities, so the page needs functional depth from launch. [Timeanddate](https://www.timeanddate.com/date/workdays.html) · [Day Count Box](https://daycountbox.com/business-days-calculator) |
| 4 | [Date Duration Calculator](https://www.calquanta.com/tools/date-duration-calculator) | `days between dates calculator`, `date difference calculator`, `include end date calculator` | Explain the two-date task and endpoint rules beside the inputs. Link to the add/subtract and business-day tools. Keep all three intents on their respective URLs. [Timeanddate date duration](https://www.timeanddate.com/date/duration.html) |
| 5 | [Bandwidth Calculator](https://www.calquanta.com/tools/bandwidth-calculator) | `download time calculator`, `file transfer time calculator`, `Mbps to MB/s`, `how long to download 100 GB` | Use the existing transfer-time engine and URL. Make the download-time result obvious, add 1/10/100 GB examples, and distinguish theoretical throughput from real speeds. Omni and CalculatorHub offer dedicated file size and connection speed workflows. [Omni Calculator](https://www.omnicalculator.com/other/download-time) · [CalculatorHub](https://calculatorhub.com/tools/download-time-calculator/) |
| 6 | [Speed Calculator](https://www.calquanta.com/tools/speed-calculator) | `speed distance time calculator`, `average speed calculator`, `distance from speed and time` | Make the three solve modes and supported units obvious. Add a worked example linked from the existing speed guide. The page showed 399 impressions, zero clicks and position 14.3, with weak query-level attribution. [Thously speed, distance and time calculator](https://thously.com/en/speed-distance-time/) |
| 7 | Proposed `/tools/final-grade-calculator` | `final grade calculator`, `what grade do I need on my final`, `final exam grade needed` | Next new-tool candidate after business days. Take current grade, target grade and exam weight. Show the required mark, edge cases above 100%, and a worked example. This task differs from credit-weighted GPA and is already served by dedicated calculators. [RogerHub](https://rogerhub.com/final-grade-calculator/) · [Menomonee Falls High School](https://mfhs.mfschools.net/news/final-grade-calculator) |
| 8 | [Cron Job Scheduler](https://www.calquanta.com/tools/cron-job-scheduler) | `cron expression generator`, `cron next run`, `cron every 15 minutes` | Use the existing expression validation and next-run preview, make the supported timezone behavior explicit, and link the current 15-minute examples guide. Treat as a later test given the small first-party signal and strong dedicated tools. [Crontab.guru](https://crontab.guru/) · [Crontab.io](https://crontab.io/) |

Search-result checks establish that other sites serve these tasks and show what their pages offer. No independent monthly search volumes, keyword difficulty scores, or traffic forecasts were verified. Search Console impressions count CalQuanta appearances in Google, and some query detail is withheld. The plan prioritizes actual visibility and implementation fit. [Google’s Performance report documentation](https://support.google.com/webmasters/answer/7576553)

## 30-day execution and measurement

1. **Days 1–3.** Inspect the Date and Tip URLs in Search Console. Record indexed versus live status, Google-selected canonical, and rendered title. The web search snapshot showed older generic 2026 titles with duplicated branding. The current repository already supplies descriptive titles through `apps/web/data/tool-search-intent.json`. Verify deployment and recrawling before opening a metadata rewrite. The submitted sitemap reported 138 URLs, zero errors and zero warnings. Use the Page indexing report and URL Inspection to establish coverage. [Google title links](https://developers.google.com/search/docs/appearance/title-link)
2. **Days 4–10.** Ship date presets, the 2027 example and links between date tools. Improve the mobile tip workflow once the production checks establish the page state. Preserve the canonical URLs. If time is tight, publish the date improvements first.
3. **Days 11–21.** Ship the Business Days Calculator with documented holiday and endpoint behavior, add it to the sitemap and directory, and link it from both date tools. Refresh the existing bandwidth page if capacity remains.
4. **Days 22–30.** Check discovery and indexing for the new page. Track weekly clicks first, then impressions, CTR, and average position for each page and its target queries. Review US/mobile separately for tips. Compare changes with the four weekly baselines above and annotate launch dates. Review after two full post-indexing weeks, since low click counts and the tip-page spike make short sitewide comparisons unreliable. Use that review to choose between the speed update and the final-grade build.

Search results are a dated snapshot, and several CalQuanta URLs could only be checked through Search Console and repository code. The cause of the tip visibility drop and Google’s current index state for those URLs remain unverified. This research made no production changes.
