# CalQuanta new tool ideas: keyword research

Research completed December 12, 2026. It builds on `KEYWORD-RESEARCH-2026-11.md` and `ALL-TOOLS-KEYWORD-AUDIT-2026-11.md`.

## How to read this

- **Est. US volume** is a monthly range. It comes from public benchmarks: Ahrefs' free-tools study lists mortgage calculator at 2.2M, calorie calculator at 868K, GPA calculator at 550K, paycheck calculator at 378K and margin calculator at 55K. LinkDR puts paycheck calculator near 550K. The other ranges are estimates from known search patterns. **Check every number in Google Keyword Planner or Ahrefs/Semrush before you build.** Tools only ever give estimates.
- **Difficulty** is a judgment for a new site: Low (focused utilities rank), Med (Calculator.net, Omni and NerdWallet own the top results, but the long tail is open) or High (only win the long tail).
- **Reuse** is the CalQuanta engine or page pattern each tool can build on. Ideas with heavy reuse ship faster.

## The strategy that matters more than any single tool

Search Console shows the site at **21 clicks and 23K impressions** for Aug–Nov 2026. With authority that low, Google will not rank a new page on page one for terms like "loan calculator" or "mortgage calculator" for a long time. Growth will come from three things:

1. **Programmatic long-tail pages built on existing engines.** The `mortgage-calculator/[state]` pattern can be repeated for paychecks, sales tax and unit conversions. Each page targets a 1K–50K keyword that big sites cover thinly.
2. **Seasonal timing.** Tax tools need to be indexed **before January 15**, when "tax calculator" and "tax bracket" searches climb steeply until mid-April. The IRS published 2027 brackets under Rev. Proc. 2026-35 (about +3.2%, $16,600 single standard deduction), so the data is ready now.
3. **Clusters, not one-offs.** Each new tool should link to and from 2–3 existing tools, so authority flows from the pages that already earn impressions (Date and Tip).

## Ranked list: 20 tools

### Tier 1: build first (high demand, heavy reuse, timely)

| # | Tool and URL | Primary keyword | Est. US volume | Difficulty | Secondary / long-tail keywords | Reuse | Why now |
|---|---|---|---|---|---|---|---|
| 1 | State paycheck calculators `/tools/salary-calculator/[state]` | `[state] paycheck calculator` | CA 100–200K, TX 60–120K, NY 60–100K, FL 40–80K; 50 states total 1M+ | Med (High for CA/NY) | `california take home pay calculator`, `texas salary calculator`, `ny paycheck calculator hourly` | Salary engine already has state tax; copy the mortgage `[state]` template | Largest total opportunity, and no new engine is needed |
| 2 | Income tax / tax bracket calculator 2027 `/tools/income-tax-calculator` | `income tax calculator` | 100–250K (peaks Jan–Apr) | High head / Low for year terms | `tax bracket calculator`, `2027 tax brackets`, `effective tax rate calculator`, `what tax bracket am i in` | Salary engine's federal tables | Year-specific terms are new, so no one has authority on them yet. Index before mid-January |
| 3 | Macro calculator `/tools/macro-calculator` | `macro calculator` | 150–300K | Med | `macro calculator for weight loss`, `iifym calculator`, `protein carbs fat calculator`, `keto macro calculator` | Calorie/TDEE engine | January fitness peak. Pairs with Calorie, BMI and Body Fat |
| 4 | Time card calculator `/tools/time-card-calculator` | `time card calculator` | 150–300K | Low–Med | `timesheet calculator`, `work hours calculator with lunch`, `biweekly time card calculator`, `overtime calculator` | Hours calculator | Weak competition and weekly repeat use. Links to Hourly to Salary |
| 5 | Sales tax calculator + state pages `/tools/sales-tax-calculator/[state]` | `sales tax calculator` | 100–200K; `[state] sales tax calculator` 5–40K each | Med / Low for states | `reverse sales tax calculator`, `texas sales tax calculator`, `price before tax calculator` | State data and `[state]` template | 50+ easy long-tail pages. The reverse calculation is underserved |
| 6 | Profit margin and markup calculator `/tools/margin-calculator` | `margin calculator` | 50–100K | Low–Med | `profit margin calculator`, `markup calculator`, `gross margin formula`, `markup vs margin` | Percentage engine | High CPC, a business audience, and it suits the barcode/retail users |

### Tier 2: strong demand, fast to build

| # | Tool and URL | Primary keyword | Est. US volume | Difficulty | Secondary / long-tail keywords | Reuse |
|---|---|---|---|---|---|---|
| 7 | Fraction calculator `/tools/fraction-calculator` | `fraction calculator` | 200–400K | Med | `simplify fractions calculator`, `mixed number calculator`, `fraction to decimal`, `adding fractions with different denominators` | New engine (simple) |
| 8 | Grade calculator (weighted) `/tools/grade-calculator` | `grade calculator` | 200–400K | Med | `weighted grade calculator`, `test grade calculator`, `what grade do i need` | Final Grade and GPA tools |
| 9 | CD calculator `/tools/cd-calculator` | `cd calculator` | 100–200K | Med | `cd interest calculator`, `cd rates calculator`, `apy calculator`, `cd vs high yield savings` | Compound interest engine |
| 10 | Discount / percent off calculator `/tools/discount-calculator` | `discount calculator` | 100–200K | Low | `percent off calculator`, `sale price calculator`, `30% off calculator`, `double discount calculator` | Percentage engine. Static pages for "20/30/40% off" |
| 11 | BMR calculator `/tools/bmr-calculator` | `bmr calculator` | 100–200K | Med | `basal metabolic rate calculator`, `mifflin st jeor calculator`, `bmr to lose weight` | Calorie engine (a few hours of work) |
| 12 | Refinance calculator `/tools/refinance-calculator` | `refinance calculator` | 100–200K | High | `mortgage refinance break even calculator`, `should i refinance calculator`, `cash out refinance calculator` | Mortgage and amortization engines |
| 13 | Debt snowball / avalanche calculator `/tools/debt-payoff-calculator` | `debt snowball calculator` | 30–60K | Low | `debt avalanche calculator`, `snowball vs avalanche`, `debt payoff planner` | Credit card payoff engine. January resolution peak |
| 14 | Capital gains tax calculator `/tools/capital-gains-tax-calculator` | `capital gains tax calculator` | 50–120K (tax season) | Med | `short term capital gains tax`, `capital gains tax on home sale`, `crypto capital gains calculator` | Stock profit and tax-bracket engines |

### Tier 3: new clusters and quick wins

| # | Tool and URL | Primary keyword | Est. US volume | Difficulty | Secondary / long-tail keywords | Reuse |
|---|---|---|---|---|---|---|
| 15 | Square footage calculator `/tools/square-footage-calculator` | `square footage calculator` | 100–200K | Med | `sq ft calculator`, `square feet to square meters`, `room square footage` | Starts a home-project cluster |
| 16 | Concrete calculator `/tools/concrete-calculator` | `concrete calculator` | 150–300K | Med | `cubic yards calculator`, `concrete bag calculator`, `how many bags of concrete` | Same cluster. Spring peak, so build in Feb–Mar |
| 17 | HELOC / home equity calculator `/tools/heloc-calculator` | `heloc calculator` | 50–100K | Med | `home equity loan calculator`, `heloc payment calculator`, `how much equity can i borrow` | Mortgage and home affordability. Very high CPC |
| 18 | Military time converter `/tools/military-time-converter` | `military time converter` | 50–150K | Low | `military time chart`, `24 hour to 12 hour`, `1700 military time` | Time calculator. Static pages for each hour |
| 19 | Standard deviation calculator `/tools/standard-deviation-calculator` | `standard deviation calculator` | 50–100K | Low–Med | `variance calculator`, `mean median mode calculator`, `z score calculator` | Starts a statistics cluster for the GPA/student audience |
| 20 | Conception calculator `/tools/conception-calculator` | `conception calculator` | 30–80K | Low | `when did i conceive`, `conception date calculator`, `reverse due date calculator` | Ovulation and pregnancy engines |

### Bonus: programmatic unit-conversion pages

`/tools/unit-converter` already exists. Searches like `cm to inches`, `kg to lbs` and `ml to oz` each get 100K–1M+, and long-tail searches like `165 cm in feet` or `70 kg in pounds` run in the thousands with low difficulty. Pages such as `/convert/cm-to-inches` and `/convert/165-cm-to-feet` (one useful, non-thin page per common value) are one of the strongest long-term traffic sources for calculator sites. Give each page a conversion table and a formula so it isn't thin content.

## Build order (next 90 days)

| When | Ship | Reason |
|---|---|---|
| Dec 15–31 | #2 Income tax 2027, #1 state paycheck pages (top 10 states first), #3 Macro | Indexed before the January tax and fitness peaks |
| Jan | #13 Debt snowball, #14 Capital gains, #11 BMR, remaining paycheck states | Resolution and tax season |
| Feb | #4 Time card, #5 Sales tax + states, #6 Margin, #10 Discount | Evergreen, low difficulty |
| Mar | #7 Fraction, #8 Grade, #19 Std dev, #15–16 home cluster | Student calendar and spring projects |
| Ongoing | Unit-conversion programmatic pages, 20–50 per week | Long-tail compounding |

## Page checklist for each new tool

- Put the exact keyword in the title, H1 and URL, and add the year for tax tools ("2027").
- Put the calculator above the fold, with a worked example and formula directly below it. The tip-calculator data shows "how to calculate X" queries land on tool pages.
- Add FAQ schema built from People Also Ask questions, plus `SoftwareApplication`/`WebApplication` schema.
- Link to 2–3 related tools and one blog guide, and add the tool to `data/tools.ts`, the sitemap and `llms.txt`.
- After 28 days, check impressions in Search Console. Improve pages that rank at positions 8–20 before you build more.

## Sources

- [Ahrefs: The Free Tools SEO Strategy](https://ahrefs.com/blog/the-free-tools-seo-strategy/): calculator volume benchmarks
- [LinkDR: paycheck calculator](https://linkdr.com/keyword/paycheck+calculator): about 550K US searches a month
- [Ahrefs: search volume accuracy](https://help.ahrefs.com/ahrefs-terminology/keywords-explorer/how-accurate-is-the-keyword-search-volume-in-ahrefs)
- [Accounting Today: IRS sets inflation adjustments for tax year 2027](https://www.accountingtoday.com/news/irs-sets-inflation-adjustments-for-tax-year-2027)
- [Money: 2027 federal income tax brackets](https://money.com/irs-tax-brackets-standard-deduction-2027/)
