# Calculator keyword and search-intent work

Research date: 8 November 2026. Goal confirmed by the owner: visitors using the existing calculators. Existing URL paths and canonical targets are preserved. Financial tax/retirement tools target the US where their implementation is US-specific; general utilities use English task terminology.

## Evidence and limits

This is qualitative search-intent research: live searches and direct inspection of tool publishers' pages, checked against this repository's actual inputs, outputs, and limitations. Titles and form labels reveal how a task is described and which modifiers distinguish it. They do not establish search volume, ranking difficulty, advertiser CPC, or conversion rate.

The phrases below are editorial targets. Some are directly supported by a reviewed tool page's terminology; others extend the same intent pattern using verified CalQuanta functionality. No phrase is represented as a measured high-converting keyword or a low-competition opportunity. Paid keyword data and the site's Search Console/analytics would be needed to validate those claims.

Research sources include:

- [Investor.gov compound-interest calculator](https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator): initial investment and monthly contribution terminology.
- [TransUnion credit-card payoff calculator](https://www.transunion.com/tools/credit-card-payoff-calculator): payoff time versus payment for a target time.
- [Calculator.net salary calculator](https://www.calculator.net/salary-calculator.html): pay frequency and hourly/annual conversion. US after-tax wording is additionally justified by CalQuanta's actual tax functionality.
- [Auto-loan calculator](https://www.calculator.net/auto-loan-calculator.html): payment, trade-in, sales tax, and fees.
- [401(k) calculator](https://www.calculator.net/401k-calculator.html) and [Roth IRA calculator](https://www.calculator.net/roth-ira-calculator.html): employer match, contributions, and projected balances.
- [Calorie calculator](https://www.calculator.net/calorie-calculator.html) and [body-fat calculator](https://www.calculator.net/body-fat-calculator.html): daily energy estimates and circumference-method intent. These pages inform wording; they are not clinical validation of CalQuanta's formulas.
- [GPA calculator](https://www.calculator.net/gpa-calculator.html): course credits, grade scales, and the distinction between credit weighting and other grading rules.
- [Timeanddate duration tool](https://www.timeanddate.com/date/duration.php) and [help](https://www.timeanddate.com/date/duration-help.html): counting days versus adding dates, inclusive end dates versus business days.
- [Bandwidth calculator](https://www.calculator.net/bandwidth-calculator.html), [subnet calculator](https://www.calculator.net/ip-subnet-calculator.html), and [speed calculator](https://www.calculator.net/speed-calculator.html): specific output/unit tasks rather than broad utility labels.
- [Crontab.guru](https://crontab.guru/): cron expression editing and schedule terminology.
- [QRCode Monkey](https://www.qrcode-monkey.com/) and [TEC-IT Code 128 generator](https://barcode.tec-it.com/en/Code128): logo/download/content-type and barcode-format workflows. Features in another tool were not assumed to exist in CalQuanta.

## Implementation

`apps/web/data/tool-search-intent.json` holds one primary phrase, related search aliases, a title, description, heading, and original task-specific Q&A for each of the 36 tools. The shared SEO helper uses these titles/descriptions for search/social metadata. Directory descriptions and local search use the same data. Plain-text headings and selected rich headings were aligned with their supported task. The Q&A is visible on the page and includes a return-to-tool link.

This work does not add lists of keywords to the page or claim a ranking benefit from the meta-keywords tag. Google explicitly states that it ignores that tag in [supported meta-tag documentation](https://developers.google.com/search/docs/crawling-indexing/special-tags). Natural task language is used in visible copy and titles, consistent with [Google's guidance against keyword stuffing](https://developers.google.com/search/docs/essentials/spam-policies).

Important intent separations:

- Student loan calculator: payment from a loan term, with extra-payment comparisons. Student loan payoff calculator: payoff time from a monthly payment budget. Their existing URLs remain distinct.
- Date calculator: add/subtract calendar intervals. Date duration: count between two dates. Neither advertises business-day or holiday exclusion.
- Mortgage: taxes, insurance, PMI, HOA, and amortization; no claim of unsupported extra-principal payment modeling.
- Compound interest: monthly compounding/contributions; no advertised daily-compounding selector the UI does not provide.
- GPA: credit weighting; no unsupported AP/IB honors bonus claims.
- QR codes: static generation and supported exports/content types; no advertised dynamic tracking or post-download editing.
- Cron: five-field expressions and previews; no advertised Quartz syntax or live execution monitoring.
- Health: estimates and supported units/formulas; no promised diagnosis, treatment, or guaranteed result.

## Initial measurement priorities

Start reviewing Search Console performance for US take-home pay, mortgage with taxes/insurance, auto loan with tax/trade-in, compound interest with monthly contributions, credit-card payoff, student-loan payoff, QR codes with logos, barcode labels, cron expressions, and download-time calculations. This is an editorial test order based on clear tasks and current features, not a traffic forecast.

After deployment, confirm the changed pages have been recrawled. Compare query/page impressions, CTR, clicks, and actual calculator usage over comparable periods. Separate newly indexed pages from already indexed pages so indexing changes are not confused with copy improvements. Clicks on a return-to-tool anchor are not proof that someone completed a calculation. No new analytics tracking or collection of calculator inputs was added.

## Keyword map

Validation: the fresh production build and web typecheck passed. Expanded production SEO checks passed for all 134 original sitemap URLs, including exact tool metadata, visible task Q&A, return-to-tool navigation, task-phrase directory search, and canonical preservation. Evidence: `keyword-build.log`, `keyword-typecheck.log`, and `keyword-seo-regression.log`. Changes are local and require deployment before they affect the public site.

Titles, descriptions, related phrases, and Q&A are fully specified in the JSON file. The following table lists the primary target for each unchanged route.

| Existing route                             | Primary task phrase                                     | Related phrases                                                                                                   |
| ------------------------------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `/tools/salary-calculator`                 | US take-home pay calculator                             | salary after tax calculator; gross to net salary; hourly to annual salary; US paycheck calculator                 |
| `/tools/mortgage-calculator`               | mortgage calculator with taxes and insurance            | mortgage payment calculator with PMI; monthly home loan payment; mortgage amortization schedule                   |
| `/tools/auto-loan-estimator`               | auto loan calculator with tax and trade-in              | car payment calculator; vehicle loan monthly payment; car loan interest calculator                                |
| `/tools/amortization-schedule`             | loan amortization schedule calculator                   | monthly loan payment schedule; principal and interest calculator; amortization table                              |
| `/tools/compound-interest-calculator`      | compound interest calculator with monthly contributions | investment growth calculator; monthly savings calculator; compound savings calculator                             |
| `/tools/401k-retirement-calculator`        | 401k calculator with employer match                     | 401k retirement savings calculator; retirement balance projection; 401k contribution calculator                   |
| `/tools/roth-ira-calculator`               | Roth IRA growth calculator                              | Roth IRA retirement calculator; annual IRA contributions calculator; Roth IRA future balance                      |
| `/tools/stock-profit-calculator`           | stock profit calculator after commissions               | stock return on investment calculator; share profit loss calculator; stock break-even price                       |
| `/tools/emergency-fund-calculator`         | emergency fund calculator                               | 3 to 6 month emergency fund; emergency savings goal calculator; months of expenses saved                          |
| `/tools/estate-tax-calculator`             | federal estate tax calculator                           | 2026 estate tax exemption calculator; estate tax estimate; estate value after federal tax                         |
| `/tools/finance-calculator`                | time value of money calculator                          | TVM calculator; present value calculator; future value payment calculator                                         |
| `/tools/student-loan-calculator`           | student loan calculator with extra payments             | student loan monthly payment calculator; student loan interest savings; extra student loan payment                |
| `/tools/student-loan-repayment-calculator` | student loan payoff calculator                          | student loan payoff date; student loan repayment calculator by monthly payment; how long to pay off student loans |
| `/tools/credit-card-payoff-calculator`     | credit card payoff calculator                           | credit card debt payment calculator; credit card payoff time; payment to pay off credit card                      |
| `/tools/inflation-calculator`              | inflation purchasing power calculator                   | CPI inflation calculator; future cost calculator; dollar purchasing power                                         |
| `/tools/tip-calculator`                    | tip and bill split calculator                           | restaurant tip calculator; split bill with tip; tip per person                                                    |
| `/tools/bmi-calculator`                    | adult BMI calculator                                    | body mass index calculator; BMI calculator kg cm; BMI calculator pounds feet                                      |
| `/tools/calorie-calculator`                | maintenance calorie calculator                          | TDEE calculator; BMR calculator; daily calorie needs calculator                                                   |
| `/tools/body-fat-calculator`               | Navy body fat calculator                                | body fat percentage calculator; body fat tape measurement; body fat calculator metric                             |
| `/tools/ideal-weight-calculator`           | ideal body weight calculator                            | ideal weight by height; body frame size calculator; Devine ideal weight formula                                   |
| `/tools/gpa-calculator`                    | credit weighted GPA calculator                          | college GPA calculator; GPA calculator 4.0 scale; GPA calculator 4.33 scale                                       |
| `/tools/date-duration-calculator`          | days between dates calculator                           | date duration calculator; date difference in months and days; include end date calculator                         |
| `/tools/age-calculator`                    | age calculator by date of birth                         | exact age in years months days; age on a specific date; next birthday calculator                                  |
| `/tools/time-calculator`                   | time duration calculator                                | hours and minutes calculator; time difference calculator; add subtract time                                       |
| `/tools/date-calculator`                   | add or subtract days from a date                        | date calculator; date plus days calculator; weeks months from a date                                              |
| `/tools/day-of-week-calculator`            | day of the week calculator                              | what day was I born; weekday for a date; leap year date calculator                                                |
| `/tools/cron-job-scheduler`                | cron expression generator                               | crontab expression builder; cron expression explainer; cron next run calculator                                   |
| `/tools/bandwidth-calculator`              | file download time calculator                           | bandwidth calculator; Mbps to MB per second; file transfer time calculator                                        |
| `/tools/binary-converter`                  | text to binary converter                                | binary to text converter; decimal to binary converter; binary to hexadecimal                                      |
| `/tools/ip-subnet-calculator`              | IP subnet calculator                                    | IPv4 CIDR calculator; IPv6 subnet calculator; subnet mask and host range                                          |
| `/tools/speed-calculator`                  | speed distance time calculator                          | average speed calculator; distance from speed and time; travel time calculator                                    |
| `/tools/temperature-calculator`            | Celsius to Fahrenheit converter                         | Fahrenheit to Celsius calculator; Kelvin temperature converter; Rankine converter                                 |
| `/tools/velocity-calculator`               | kinematics velocity calculator                          | initial and final velocity calculator; acceleration displacement calculator; SUVAT calculator                     |
| `/tools/password-generator`                | random password generator                               | strong password generator; password generator with symbols; browser password generator                            |
| `/tools/qr-code-generator`                 | free QR code generator with logo                        | QR code generator PNG SVG; WiFi QR code generator; custom QR code maker                                           |
| `/tools/barcode-generator`                 | free barcode label generator                            | Code 128 barcode generator; product barcode label maker; barcode generator PNG SVG                                |
