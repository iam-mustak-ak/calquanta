# CalQuanta: Phase 4 Report (Calculator Pages), Batch 1

**Date:** 2026-11-24 · **Branch:** `redes` · **Status:** Batch 1 complete and tested; uncommitted; awaiting approval.

Phase 4 covers 57 calculators (39 with their own custom page, 18 on the shared tool shell), some with 2,000-line components. As the brief allows, it is being delivered in batches. **Batch 1** applies everything that can be improved through shared code across all 57 pages, plus targeted per-calculator fixes:

- Accessibility labels.
- Mobile overflow fixes.
- Verified calculation-method sections for 8 calculators.

**Every one of the 57 calculators was tested in this batch.**

- No calculation formulas, engines, inputs, outputs, routes, metadata or canonicals were changed.
- The engine regression suite (33 known answers + 47 output snapshots) is unchanged and passing.

---

## 1. Calculator inventory

**Template:**
- *shell* = `ToolPageShell` + `ToolUi` primitives.
- *custom* = its own page composition and component.

**Logic:**
- **E** = workspace engine package (covered by `scripts/verify-engines.cjs`).
- **L** = `apps/web/lib/*` (also covered).
- **I** = inline logic inside the component (no automated known-answer test yet).

**Exports:** what the calculator offers, as tested in Batch 1.

| # | Calculator (route `/tools/…`) | Template | Component(s) | Logic | Charts | Exports / actions |
|---|---|---|---|---|---|---|
| 1 | salary-calculator | custom | SalaryCalculator + Content | E | Pie | Print |
| 2 | hourly-to-salary-calculator | shell | HourlyToSalaryCalculator | I | – | – |
| 3 | mortgage-calculator (+51 state pages) | custom | MortgageCalculator + Content, StateMortgageExample | E | Pie | CSV, PDF, Print |
| 4 | home-affordability-calculator | shell | HomeAffordabilityCalculator | L | – | – |
| 5 | auto-loan-estimator | custom | AutoLoanCalculator + Content | E | Pie | CSV, PDF, Print |
| 6 | personal-loan-calculator | shell | PersonalLoanCalculator | L | – | – |
| 7 | amortization-schedule | custom | AmortizationCalculator + Content | E | Area | CSV, PDF, Print |
| 8 | compound-interest-calculator | custom | CompoundInterestCalculator + Content | E | Area | CSV, PDF, Print |
| 9 | 401k-retirement-calculator | custom | Retirement401kCalculator + Content | E | Area | CSV, PDF, Print |
| 10 | roth-ira-calculator | custom | RothIraCalculator + Content | E | Area, Line, Pie | CSV, PDF, Print |
| 11 | stock-profit-calculator | custom | StockProfitCalculator + Content | E | Bar | Print |
| 12 | emergency-fund-calculator | custom | EmergencyFundCalculator + Content | E | Pie | Print |
| 13 | estate-tax-calculator | custom | EstateTaxCalculator + Content | E | Pie | Print |
| 14 | finance-calculator (TVM) | custom | FinanceCalculator + Content | E | – | – |
| 15 | student-loan-calculator | custom | StudentLoanCalculator + Content | E | Pie | Print |
| 16 | student-loan-repayment-calculator | custom | StudentLoanRepaymentCalculator + Content | E | Area | Print |
| 17 | credit-card-payoff-calculator | custom | CreditCardPayoffCalculator + Content | E | Line, Pie | CSV, PDF, Print |
| 18 | inflation-calculator | custom | InflationCalculator + Content | E | Line | – |
| 19 | tip-calculator | custom | TipCalculator + Content | I | – | – |
| 20 | bmi-calculator | custom | BmiCalculator + Content | E | – | – |
| 21 | calorie-calculator | custom | CalorieCalculator + Content | E | – | – |
| 22 | pace-calculator | shell | PaceCalculator | I | – | – |
| 23 | body-fat-calculator | custom | BodyFatCalculator + Content | E | Pie | – |
| 24 | ideal-weight-calculator | custom | IdealWeightCalculator + Content | E | – | – |
| 25 | pregnancy-due-date-calculator | shell | PregnancyDueDateCalculator | L | – | – |
| 26 | ovulation-calculator | shell | OvulationCalculator | L | – | – |
| 27 | gpa-calculator | custom | GpaCalculator + Content | I | – | – |
| 28 | final-grade-calculator | shell | FinalGradeCalculator | I | – | – |
| 29 | percentage-calculator | shell | PercentageCalculator | I | – | – |
| 30 | word-counter | custom | WordCounter | L | – | Copy |
| 31 | date-duration-calculator | custom | DateDurationCalculator + Content | E | – | Copy |
| 32 | business-days-calculator | custom | BusinessDaysCalculator | E | – | – |
| 33 | days-until-calculator | shell | DaysUntilCalculator | L | – | – |
| 34 | age-calculator | custom | AgeCalculator + Content | E | – | Copy |
| 35 | time-calculator | custom | TimeCalculator + Content | E | – | – |
| 36 | hours-calculator | shell | HoursCalculator | L | – | – |
| 37 | date-calculator | custom | DateCalculator + Content | E | – | – |
| 38 | day-of-week-calculator | custom | DayOfWeekCalculator + Content | E | – | – |
| 39 | cron-job-scheduler | custom | CronJobScheduler + Content | I | – | Copy |
| 40 | bandwidth-calculator | custom | BandwidthCalculator + Content | E | – | – |
| 41 | internet-speed-test | custom | InternetSpeedTest | Cloudflare speedtest library | – | – |
| 42 | binary-converter | custom | BinaryConverter + Content | E | – | Copy |
| 43 | ip-subnet-calculator | custom | IpSubnetCalculator + Content | E | – | Copy |
| 44 | unix-timestamp-converter | shell | UnixTimestampConverter | I | – | Copy |
| 45 | json-formatter | shell | JsonFormatter | I | – | Copy |
| 46 | base64-encoder-decoder | shell | Base64Tool | I | – | Copy |
| 47 | uuid-generator | shell | UuidGenerator | I | – | Copy |
| 48 | color-converter | shell | ColorConverter | L | – | Copy |
| 49 | markdown-to-html | shell | MarkdownToHtml | L | – | Download (.html), Copy |
| 50 | markdown-to-text | shell | MarkdownToText | L | – | Copy |
| 51 | speed-calculator | custom | SpeedCalculator + Content | E | – | – |
| 52 | temperature-calculator | custom | TemperatureCalculator + Content | E | – | – |
| 53 | unit-converter | shell | UnitConverter | L | – | – |
| 54 | velocity-calculator | custom | VelocityCalculator + Content | E | – | – |
| 55 | password-generator | custom | PasswordGenerator + Content | I (crypto) | – | Copy |
| 56 | qr-code-generator | custom | QrCodeGenerator + Content | I (`qrcode`) | – | PNG, SVG, PDF, Copy |
| 57 | barcode-generator | custom | BarcodeGenerator + Content | I (`jsbarcode`) | – | PNG, SVG, label PDF, Print, local inventory |

Full input and output lists per calculator are in `docs/audit/CALQUANTA-PHASE-0-AUDIT.md` §3 and are unchanged by this batch.

---

## 2. Routes updated

- **All 57 `/tools/*` routes and the 51 `/tools/mortgage-calculator/[state]` routes** pick up the shared template changes. No route was added, removed or renamed.
- **8 page files** gained a "How it's calculated" section:
  - `amortization-schedule`
  - `auto-loan-estimator`
  - `compound-interest-calculator`
  - `credit-card-payoff-calculator`
  - `emergency-fund-calculator`
  - `inflation-calculator`
  - `stock-profit-calculator`
  - `tip-calculator`

---

## 3. Components created or modified

### Created

| File | Purpose |
|---|---|
| `components/tools/CalculationMethod.tsx` | Reusable "How it's calculated" section: formula block(s), variable definitions, a worked example and assumptions/limitations. Renders nothing for calculators without an entry |
| `data/calculation-methods.ts` | Method content. Each entry cites the source file it mirrors, and **each worked-example number is computed by calling that calculator's own engine at build time**, so it cannot drift from the calculator |

### Shared template (affects all calculator pages)

| File | Change |
|---|---|
| `components/tools/ToolBreadcrumbs.tsx` | The visible trail now includes the real category: **Home › Calculators › Finance › Mortgage Calculator**, with Finance linking to the existing category view (`/tools?sector=finance`). `BreadcrumbList` JSON-LD is **unchanged** (canonical URLs only, because `?sector=` canonicalises to `/tools`). The `id="calculator"` anchor is kept |
| `components/tools/RelatedTools.tsx` | Now a **server component** (was client). It uses the Phase 3 `CalculatorCard` (stretched link plus a separate bookmark button). Selection logic and order are unchanged. "Guides for this calculator" now appears above the related cards |
| `components/tools/ToolIntentGuide.tsx` | Restyled; the task question (checked by `test:seo`) and its `#calculator` link are kept ("Back to the calculator") |
| `components/tools/ToolUi.tsx` | All shared primitives restyled on design tokens: `INPUT_CLASS` (44px minimum, 3:1 borders, visible focus ring), `LABEL_CLASS`, buttons, `ToolFrame` (H1/intro), `Panel`, `ResultPanel` (live region kept), `BigResult`, `StatList`, `Field`, `Segmented`. **APIs are unchanged**, so the 18 shell calculators were restyled with no logic edits |
| `components/tools/ToolPageShell.tsx` | FAQ and table styling on tokens. The FAQ now uses the shared `content-faq-item` disclosure |
| `app/content.css` | `.cq-content` (calculator explanation container) and `.cq-heading` moved to tokens (typeface, size, colour, width) |
| `packages/ui/src/styles/globals.css` | Legacy tokens remapped: `--brand` #137fec → **#3159a5** (the design-system blue) and `--bg-light` → **#f7f9fc** |

**Why the token remap matters:** the old brand blue measured 3.98:1 against white, failing WCAG AA. The bespoke calculators use it 773 times as `text-brand`, plus `bg-brand`, `ring-brand` and so on. Remapping the token fixes contrast and makes the visuals consistent across all 39 custom calculators without touching their markup. It also affects blog and about pages that use `brand`, with the same improvement.

### Per-calculator edits (markup only; no logic)

**Accessibility labels:**
- **What changed:** label/control associations (`htmlFor` + `id`) or `aria-label`s were added to **51 files' worth of controls**, covering the 116 previously unlabelled controls in 24 calculators.
- **Calculators:** Barcode, GPA, Roth IRA, Body Fat, Bandwidth, Calorie, Date, Cron, Velocity, Speed, BMI, Credit Card, Inflation, Ideal Weight, Tip, Date Duration, Age, Time, IP Subnet, Day of Week, Binary, Temperature, Password and Mortgage.
- **Method:**
  - A conservative script paired static-text labels with the control directly beneath them.
  - Secondary controls (inches beside feet, unit selects, GPA row fields, colour and range pickers) got descriptive `aria-label`s.
  - Dynamic labels (`{field.label}`) got `htmlFor={\`cron-field-${key}\`}`.

**Mobile overflow:**
- **Grids:** 36 custom calculator and content files had grids written as `grid lg:grid-cols-12` / `grid md:grid-cols-2` with no base column definition. On phones that falls back to an `auto` column sized to its widest content, which caused the Credit Card, Inflation and Cron overflows. Adding `grid-cols-1` (`minmax(0, 1fr)`) gives identical desktop layout.
- **Barcode tabs:** the barcode tab bar now scrolls within its own row (`overflow-x-auto`).

---

## 4. Calculator-specific content improvements

"How it's calculated" sections were added for 8 calculators. Formulas were transcribed from the code each calculator actually runs, and the worked examples were computed by that code and then **checked against independent arithmetic**:

| Calculator | Formula source | Worked example (rendered) | Independent check |
|---|---|---|---|
| Compound interest | `compound-interest-calculator.ts` (monthly loop; end-of-month contributions) | $5,000 + $200/month, 6%, 10 years → **$41,872.85** | Closed form 5,000·1.005¹²⁰ + 200·(1.005¹²⁰−1)/0.005 = 41,872.85 ✓ |
| Amortization | `amortization-calculator.ts` | $20,000, 7%, 5 years → **$396.02/month** | Standard payment formula ✓ (also a known-answer test) |
| Auto loan | `auto-loan-calculator.ts` (tax on price − trade-in; fees financed) | Financed **$24,250.00**, payment **$474.48** | (30,000−5,000)·7% = 1,750; 30,000+1,750+500−3,000−5,000 = 24,250; payment 474.4791 → $474.48 ✓ |
| Credit card payoff | `credit-card-payoff-calculator.ts` (both modes) | $5,000, 18%, $200/month → **32 months**; 24-month goal → **$249.62** | Log formula ✓ (known-answer test); annuity formula ✓ |
| Stock profit | `stock-profit-calculator.ts` | 50 shares, $40 → $46, $4.95 fees → **$290.10, 14.47%**, break-even **$40.20** | 2,295.05 − 2,004.95 = 290.10 ✓ |
| Inflation | `inflation-calculator.ts` (projection + BLS CPI-U table) | $1,000, 3%, 10 years → **$1,343.92**; $100 (2000→2024) → **$182.17** | 1.03¹⁰; 100·313.689/172.2 ✓ |
| Emergency fund | `emergency-fund-calculator.ts` | $3,000/month × 6 → **$18,000**, shortfall **$10,500**, **2.5 months** covered | Arithmetic ✓ |
| Tip | `TipCalculator.tsx` (inline: `bill × tip ÷ 100`, total ÷ people) | $84.50, 18%, 3 people → **$33.24** each | 15.21 + 84.50 = 99.71; ÷3 = 33.237 ✓ |

Each section also states the assumptions that apply to that calculator. Examples:
- The trade-in sales-tax credit isn't available in every state.
- Card issuers use average daily balance.
- The payment must exceed one month's interest.
- CPI is a national average.
- Contributions are made at the end of the month.
- The tip is calculated on the amount you enter.

No generic or repeated filler was added. FAQs were not added in this batch: 52 of the 57 pages already have calculator-specific FAQs.

---

## 5. SEO metadata changes

- **No titles, descriptions, canonicals, robots or JSON-LD changed.** A production crawl of all 159 sitemap URLs found **0 differences** from Phase 3 in titles, descriptions, canonicals, robots, Open Graph, schema types and counts, H1 count and heading order.
- **`pnpm test:seo` passes**, covering:
  - the approved intent titles and descriptions;
  - the visible task question;
  - the `#calculator` anchor;
  - exactly one `WebPage` and one `BreadcrumbList` per calculator, with no SoftwareApplication or WebApplication markup;
  - server search;
  - sector guides;
  - the sitemap.
- **Structured data:** `WebApplication` / `SoftwareApplication` were **not** added. The repo's SEO test deliberately forbids them, because without real ratings or offers they would be incomplete rich-result markup, and the brief forbids inventing those.
- **New crawlable content:** 8 method sections with formulas and worked examples. The visible breadcrumb now also links each calculator to its category view.
- **Headings:**
  - One H1 per page (verified for all 159 URLs).
  - Method sections use `h2` with `h3` subsections.
  - Related tools use `h2` "Related calculators" with card `h3`s.

---

## 6. Formula and functionality preservation

| Check | Result |
|---|---|
| Engine known answers (33) and output snapshots (47 functions across finance, health, computing, date/time, physics and `lib/*`) | ✅ Identical to the Phase 1 baseline |
| `test:finance` (2026 tax tables, CPI, published examples) | ✅ |
| Calculation code changed | **None.** Diffs in calculator components are limited to `htmlFor`/`id`/`aria-label` attributes and layout classes (`grid-cols-1`, `overflow-x-auto`) |
| Exports | ✅ All re-tested (§7) |
| Bookmarks | ✅ Same `BookmarksContext`/localforage key; bookmark buttons on related-tool cards |
| Query parameters / routes | ✅ Unchanged |

---

## 7. Test results for every calculator

**What was run for each of the 57 calculators** (dev server, in-browser harness):

1. The page loads with no runtime errors.
2. The primary input is changed (number ×2+7, textarea text, a date, or text), clicking Calculate/Generate where the tool has one. **The result area must change.**
3. Number fields are set to **empty**, then **negative (−5)**; the page must not crash or show an error boundary.
4. An overflow sweep runs at **375, 768 and 1440px** on the production build (171 page/width combinations).
5. Exports and actions are clicked with downloads and the clipboard intercepted. The file name, type and size are recorded.

| Calculator | Reacts to input | Empty / negative | Exports / actions verified | Status |
|---|---|---|---|---|
| Salary | ✅ | ✅ | Print ✅ | **Passed** |
| Hourly to Salary | ✅ | ✅ | – | Passed with limitations¹ |
| Mortgage | ✅ | ✅ | CSV (16.9 KB) ✅, PDF (368 KB) ✅, Print ✅ | **Passed** |
| Home Affordability | ✅ | ✅ | – | **Passed** |
| Auto Loan | ✅ | ✅ | CSV ✅, PDF (64 KB) ✅ | **Passed** |
| Personal Loan | ✅ | ✅ | – | **Passed** |
| Amortization | ✅ | ✅ | CSV ✅, PDF (368 KB) ✅ | **Passed** |
| Compound Interest | ✅ | ✅ | CSV ✅, PDF (12 KB) ✅ | **Passed** |
| 401(k) | ✅ | ✅ | CSV ✅, PDF (40 KB) ✅ | **Passed** |
| Roth IRA | ✅ | ✅ | CSV ✅, PDF (42 KB) ✅ | **Passed** |
| Stock Profit | ✅ | ✅ | – | **Passed** |
| Emergency Fund | ✅ | ✅ | – | **Passed** |
| Estate Tax | ✅ | ✅ | – | **Passed** |
| Finance (TVM) | ✅ | ✅ | – | **Passed** |
| Student Loan | ✅ | ✅ | – | **Passed** |
| Student Loan Repayment | ✅ | ✅ | – | **Passed** |
| Credit Card Payoff | ✅ | ✅ | CSV ✅, PDF (29 KB) ✅ | **Passed** |
| Inflation | ✅ | ✅ | – | **Passed** |
| Tip | ✅ | ✅ | – | Passed with limitations¹ |
| BMI | ✅ (Calculate) | ✅ | – | **Passed** |
| Calorie | ✅ (Calculate) | ✅ | – | **Passed** |
| Pace | ✅ | ✅ | – | Passed with limitations¹ |
| Body Fat | ✅ (waist 85 → 40 in: 17.4% → 27.7%)² | ✅ | – | **Passed** |
| Ideal Weight | ✅ (Calculate) | ✅ | – | **Passed** |
| Pregnancy Due Date | ✅ | ✅ | – | **Passed** |
| Ovulation | ✅ | ✅ | – | **Passed** |
| GPA | ✅ | ✅ | – | Passed with limitations¹ |
| Final Grade | ✅ | ✅ | – | Passed with limitations¹ |
| Percentage | ✅ | ✅ | – | Passed with limitations¹ |
| Word Counter | ✅ | n/a | Copy ✅ (enabled once text exists) | **Passed** |
| Date Duration | ✅ | n/a | Copy ✅ | **Passed** |
| Business Days | ✅ | n/a | – | **Passed** |
| Days Until | ✅ | n/a | – | **Passed** |
| Age | ✅ | n/a | Copy ✅ | **Passed** |
| Time | ✅ (08:00–17:00 = 9h 0m → start 10:15 = 6h 45m ✓) | n/a | – | **Passed** |
| Hours | ✅ | ✅ | – | **Passed** |
| Date | ✅ | ✅ | – | **Passed** |
| Day of Week | ✅ | n/a | – | **Passed** |
| Cron Job Scheduler | ✅ | n/a | Copy ✅ | Passed with limitations¹ |
| Bandwidth | ✅ | ✅ | – | **Passed** |
| Internet Speed Test | ✅ (test starts) | n/a | – | Passed with limitations³ |
| Binary Converter | ✅ | n/a | – | **Passed** |
| IP Subnet | ✅ (Calculate) | n/a | – | **Passed** |
| Unix Timestamp | ✅ (0 → 1 Jan 1970 00:00:00 GMT) | n/a | – | Passed with limitations¹ |
| JSON Formatter | ✅ | n/a | Copy ✅ | Passed with limitations¹ |
| Base64 | ✅ | n/a | – | Passed with limitations¹ |
| UUID | ✅ (Generate) | ✅ | Copy all ✅ | Passed with limitations¹ |
| Color Converter | ✅ (#3159A5 → rgb(49, 89, 165), 6.77:1 ✓) | n/a | Copy ✅ | **Passed** |
| Markdown to HTML | ✅ | n/a | Download .html ✅, Copy ✅ | **Passed** |
| Markdown to Text | ✅ | n/a | – | **Passed** |
| Speed | ✅ | ✅ | – | **Passed** |
| Temperature | ✅ | ✅ | – | **Passed** |
| Unit Converter | ✅ | ✅ | – | **Passed** |
| Velocity | ✅ (v₀ = 0, a = 2, t = 5 → v = 10, d = 25 ✓) | ✅ | – | **Passed** |
| Password Generator | ✅ (Generate) | n/a | – | Passed with limitations¹ |
| QR Code Generator | ✅ | n/a | PNG ✅, SVG ✅, PDF (790 KB) ✅, Copy ✅ | Passed with limitations¹ |
| Barcode Generator | ✅ | n/a | PNG ✅, SVG ✅, label PDF (342 KB) ✅, Print ✅ | Passed with limitations¹ |

**Totals:** 41 Passed · 16 Passed with limitations · 0 Needs review · 0 Failed.

**Footnotes:**
1. **Inline logic (I):** the result reacts correctly and nothing crashes, but the calculation lives inside the component, so it has no automated known-answer test yet. Recommended next step: move these formulas into tested pure functions in Batch 2. This is a refactor, so it needs your approval because it touches calculator code.
2. **Body Fat:** age is collected but the US Navy formula doesn't use it, so changing age doesn't change the percentage. This is expected for this formula, not a bug, but the page could say so.
3. **Internet Speed Test:** depends on Cloudflare's network service. I verified that the test starts; I didn't verify measured values.

**General limitation:** boundary testing used empty and negative values on every numeric calculator. **Field-specific minimum and maximum values were not exhaustively tested** for each of the roughly 350 controls.

---

## 8. Known bugs and unresolved issues

| Item | Detail |
|---|---|
| No calculation bugs found in Batch 1 | All engine outputs match their baselines; worked examples match independent arithmetic |
| Finance (TVM) label | "Interest Rate per Year (I/Y %)" is applied per period (audit finding). This is a label/UX issue; **the formula was not changed**. A label fix needs your approval |
| Compound interest | The engine accepts `compoundingFrequency` but always compounds monthly. The UI only offers monthly, so behaviour is correct; documented in its method section |
| Recharts `width(-1)` warnings | Pre-existing build-time notices from responsive charts measuring 0 on the server; harmless |
| Bespoke calculator structure | The 39 custom calculators now share tokens, accessibility fixes and the shared surrounding template. Their internal layouts (H1 placement, card shapes, result blocks) are still individual. Migrating each onto the full shared template is Batch 3 |

---

## 9. Performance and accessibility observations

**Accessibility:**
- **0 unlabelled form controls** across all 57 calculators (354 controls checked); previously 116 in 24 calculators.
- **0 duplicate ids.**
- Brand-coloured text now passes AA (6.77:1) everywhere it's used.
- Shell inputs are 44px with visible focus rings.
- The bookmark star is a real `aria-pressed` button, no longer nested in a link.

**Mobile:**
- **0 horizontal overflow** across 171 page/width combinations. The 5 pre-existing calculator overflows are fixed.

**Performance:**
- `RelatedTools` moved from client to server rendering, which removes a client component from every calculator page.
- Example page weights (raw / gzip, JS referenced by the page HTML):

  | Page | JS | HTML (gzip) | Notes |
  |---|---|---|---|
  | `/tools/percentage-calculator` | 661 KB / 204 KB | 15 KB | About 15 KB of its own JS on top of a static page (`/about`: 646 KB) |
  | `/tools/mortgage-calculator` | 1,061 KB / 321 KB | 24 KB | Recharts and jsPDF, unchanged |

- Average HTML per sitemap URL rose from 108 KB to 118 KB raw. The related-tool cards now include their icons and descriptions, and 8 pages have method sections.
- The site's existing Recharts and jsPDF loading is unchanged. Lazy-loading charts is a Phase 7 item.

---

## 10. Calculators that still need work (next batches)

| Batch | Scope |
|---|---|
| **Batch 2: method sections** | Verified "How it's calculated" sections for the remaining calculators without one, with health calculators carrying appropriate medical disclaimers, date calculators explaining inclusivity and time zones, and technology tools explaining standards. Priority order: Salary, 401(k), Roth IRA, Student Loan ×2, Estate Tax, TVM, Personal Loan, Home Affordability; then BMI, Calorie, Body Fat, Ideal Weight, Pregnancy, Ovulation, Pace; then the date tools; then the technology tools |
| **Batch 3: structural template migration** | Move each custom calculator's H1/intro into the shared page header and wrap its interface and results in the shared calculator and result cards, one calculator per change, each re-run through the smoke, export and engine suites |
| **Optional, needs approval** | Move the 16 inline formulas into pure, tested functions (no behaviour change; adds known-answer coverage); fix the TVM "per year" label |

**Batch 1 of Phase 4 is complete. Waiting for your approval before continuing with Batch 2.**

---

# Batch 2: Calculation-method sections (2026-11-25)

**Status:** complete, uncommitted, awaiting approval.

## B2.1 Scope

Verified "How it's calculated" sections were added to the **19 calculators that had no method content**. Calculators that already explain their method were deliberately skipped, so content isn't duplicated: Salary, Mortgage, Home Affordability, Calorie, Body Fat, Ideal Weight, Ovulation, GPA, Percentage, Age, Date Duration, Day of Week, Temperature and Velocity.

| Group | Calculators | Formula source |
|---|---|---|
| Finance | 401(k), Roth IRA, Estate Tax, Finance (TVM), Student Loan, Student Loan Repayment, Personal Loan, Hourly to Salary | `financial-engines` (`retirement-401k`, `roth-ira`, `estate-tax`, `finance`, `student-loan`); `lib/loan.ts`; `HourlyToSalaryCalculator.tsx` (`periodsPerYear`) |
| Health | BMI, Pace, Pregnancy Due Date | `health-fitness-engines/bmi.ts`; `PaceCalculator.tsx` (1 mile = 1.609344 km); `lib/pregnancy.ts` (Naegele's rule and the source's IVF/conception offsets) |
| Science / math | Speed, Unit Converter, Final Grade | `physics-engines/speed.ts`; `lib/units.ts`; `FinalGradeCalculator.tsx` (`requiredFinal`) |
| Dates and time | Business Days, Days Until, Date, Time, Hours | `date-time-engines` (`business-days`, `date`, `time`); `lib/date-utils.ts`; `lib/timecard.ts` |

**Totals:** 27 of 57 calculators now have a dedicated method section (8 from Batch 1 + 19 from Batch 2). Another 14 already explained their method in existing content. The remaining 16, mostly technology tools, are planned for Batch 2b.

## B2.2 Implementation

- **`data/calculation-methods-batch2.ts` (new):**
  - Each entry cites the file it mirrors.
  - Worked examples are computed at build time by calling the same engine or `lib` function.
  - Formulas that live inside client components (Hourly, Pace, Final Grade, Tip) can't be imported by the server, so their exact expressions are restated and cited.
- **`data/calculation-methods.ts`:** merges both batches into one registry.
- **`ToolPageShell.tsx`:** renders `<CalculationMethod path={path} />` after the tool. This covers the 8 shell calculators, and renders nothing for tools without an entry.
- **Custom calculators:** 11 page files received the section directly below their calculator component.
- **No calculator component, engine or `lib` function was modified in Batch 2.**

## B2.3 Content highlights (accuracy and limitations)

- **401(k):** documents that the engine **does not cap contributions at the IRS annual limit** and doesn't model catch-up contributions; the retirement-income figure assumes a fixed 4% post-retirement return.
- **Roth IRA:** annual compounding; contribution and income limits aren't checked; the tax saving is a single-rate comparison.
- **Estate tax:** flat 40% on the amount over the year's exemption (the effective federal top rate once the unified credit has absorbed the lower brackets); federal only; portability isn't modelled.
- **TVM:** spells out the cash-flow sign convention, solving I/Y with Newton's method, and that **I/Y is a per-period rate**. This is the known label issue, now explained on the page without changing the formula.
- **Health (BMI, Pregnancy):** limitations (muscle vs fat, not for children or pregnancy; ultrasound dating can revise the date) plus a not-medical-advice note.
- **Dates:**
  - Inclusive vs exclusive counting.
  - "Today" uses the viewer's local time zone (Days Until).
  - Month-end clamping (31 January + 1 month = 28 February).
  - Midnight crossing (Time).
  - US-federal-holidays-only (2021–2099) with observed-date rules (Business Days).
  - Weekly-only overtime, with no daily overtime such as California's (Hours).
- **Speed:** notes that the engine's mile factor is rounded (1,609.34 m), while the unit converter uses the exact 1,609.344 m.

## B2.4 Verification

**Independent check of every worked example** (`verify-batch2.mjs`): I re-implemented each documented method myself (my own loops and arithmetic, not the engines) and compared it with the rendered page, on both the dev server and the production build.

| Calculator | Independently computed | Page |
|---|---|---|
| 401(k) | Balance $1,128,890.99 | ✅ |
| Roth IRA | $1,021,041.06; year 1 = $12,350 | ✅ |
| Estate tax | $16.5M net → $1.5M taxable → $600,000 | ✅ |
| TVM | FV $2,886.68 (end) / $2,949.57 (begin) | ✅ |
| Student loan | $325.58 payment; months and interest saved | ✅ |
| Student loan repayment | 88 months; total interest | ✅ |
| Personal loan | $391.34 payment; true APR 14.27% | ✅ |
| Hourly | $52,000 / $4,333.33 / $2,166.67 / $2,000 / $1,000 | ✅ |
| BMI | 22.9, 22.7; healthy range 56.7–76.3 kg | ✅ |
| Pace | 5:00 per km, 8:03 per mile, 1:45:29 half marathon | ✅ |
| Pregnancy | October 8, 2026 and October 10, 2026 | ✅ |
| Speed | 75 km/h, 46.6 mph, 40.5 knots | ✅ (the check flagged "46.60" vs "46.6", a trailing-zero difference only) |
| Unit converter | 5.632704 km | ✅ |
| Final grade | 97% (and 105%, unreachable) | ✅ |
| Business days | 5 weekdays / 4 with Thanksgiving | ✅ |
| Days until | 30 days (31 including the target) | ✅ |
| Date | February 28, 2026; June 13, 2026 | ✅ |
| Time | 8 h 30 min; 7 h 45 min | ✅ |
| Hours | 44 hours, 4 overtime, $920.00 | ✅ |

**Suites:**

| Check | Result |
|---|---|
| Build | ✅ |
| `check-types` | ✅ 7/7 |
| Lint | ✅ 0 errors (59 pre-existing warnings) |
| `test:finance` | ✅ |
| HTML payload | ✅ |
| `test:seo` (production) | ✅ 159 pages |
| Crawl diff vs Batch 1 | ✅ 0 metric differences |
| All 19 pages | ✅ HTTP 200 in production |
| `test:engines` | ✅ after the test fix below |

**Test fix (no calculation change):**
- **Problem:** on 2026-11-25, five engine snapshots (auto loan, credit card ×2, student loan ×2) failed. Those engines date their schedules from `new Date()`, and the calendar day had changed since the baseline.
- **Proof it was dates only:** I compared every snapshot after removing date strings, and **47/47 were identical to the original baseline**. `git diff` shows no engine source changes.
- **Fix:** `scripts/verify-engines.cjs` now freezes the clock (`Date` without arguments returns 2026-01-01T12:00Z) and the fixture was regenerated. The suite is now deterministic, and its values are unchanged.

## B2.5 Not re-tested in Batch 2

- **In-browser interaction smoke test.** The browser pane started refusing localhost addresses during this session, so I couldn't drive the calculators interactively this time. Batch 2 didn't modify any calculator component (only server-rendered sections were added below them), so the Batch 1 interaction and export results in §7 still apply to the same component code. Per-calculator statuses in §7 are unchanged.

## B2.6 Remaining Phase 4 work

| Batch | Scope |
|---|---|
| **Batch 2b** | Method or standards sections for the technology tools: Bandwidth, Binary, IP Subnet, Unix Timestamp, JSON, Base64, UUID, Colour, Markdown ×2, Cron, Password, QR, Barcode, Word Counter, Internet Speed Test |
| **Batch 3** | Move each custom calculator onto the full shared page template, one per change, with smoke and export re-tests (needs the browser pane allowed on localhost again) |
| **Needs approval** | Moving inline formulas into tested functions; relabelling TVM "Interest Rate per Year" as "per period" |

---

# Batch 2b: Technology tools (2026-11-25)

**Status:** complete, uncommitted, awaiting approval.

## B2b.1 Scope

"How it works" sections were added to **15 technology tools**: Bandwidth, Binary Converter, IP Subnet, Unix Timestamp, JSON Formatter, Base64, UUID, Colour Converter, Markdown to HTML, Markdown to Text, Cron, Password Generator, QR Code, Barcode and Word Counter. Internet Speed Test already explains its method, so it was skipped.

**Totals:**
- **42 of 57** calculators now have a dedicated method section (8 + 19 + 15).
- **14** already explained their method in existing content.
- **Internet Speed Test** has its own method content.
- **Every calculator page now explains how its result is produced.**

## B2b.2 Implementation

- **`data/calculation-methods-batch2b.ts` (new), merged into the registry.** Each entry cites the code it mirrors:
  - `computing-engines` for bandwidth, binary and subnet;
  - `lib/color`, `lib/markdown` and `lib/word-count`;
  - the tool components for Unix, JSON, Base64, UUID, Cron, Password, QR and Barcode.
- **Live examples:** Bandwidth, Binary, Subnet, Colour, both Markdown tools and Word Counter compute their examples with that same code at build time.
- **Standard-algorithm examples:** Base64 (Node's RFC 4648 encoder, equivalent to the tool's UTF-8 + `btoa` path), Unix (the epoch arithmetic) and the EAN-13 check digit (GS1 mod-10).
- **Wiring:** the 7 shell tools get the section through `ToolPageShell`; the 8 custom pages had it inserted below the tool.
- **No tool component was modified.**

## B2b.3 Accuracy points documented on the pages (all checked in source)

- **Bandwidth:** speeds are **decimal** (1 Mbps = 10⁶ bits/s), but file sizes in this calculator are **binary** (1 GB = 1,024³ bytes). The page explains the roughly 7% difference from decimal gigabytes.
- **Binary:** text is converted by UTF-16 character code, not UTF-8 bytes.
- **Subnet:** special handling for /31 (RFC 3021) and /32.
- **Unix:** unit detection thresholds (10¹¹ ms, 10¹⁴ µs, 10¹⁷ ns).
- **Cron:** day-of-month and day-of-week use OR semantics when both are set (standard cron); 0 and 7 both mean Sunday; next runs are in the viewer's local time zone; no seconds, `@` strings, L, W or #.
- **Password:**
  - Uses `crypto.getRandomValues` with 32-bit values; modulo bias is under 1 in 48 million.
  - The 88-character set gives about 103 bits of entropy for 16 characters.
  - It **does not force one character from each selected set** (stated on the page).
- **Markdown to HTML:** GFM via marked; raw HTML is passed through unsanitised (stated); the preview iframe is fully sandboxed.

## B2b.4 Bugs found (documented, not fixed)

| Tool | Issue | Impact | Suggested fix (needs approval) |
|---|---|---|---|
| **QR Code (Wi-Fi)** | `WIFI:S:${ssid};…P:${pass};` doesn't escape `\ ; , : "` as the Wi-Fi QR format requires | Networks whose name or password contains those characters can produce a code that scans incorrectly | Escape those five characters with a backslash in the name and password. The page currently warns users to avoid them or check the result |
| **Barcode (ITF-14)** | Validation accepts any even number of digits | Values other than 14 digits aren't valid ITF-14 shipping codes | Require exactly 14 digits, or rename the option to "ITF (Interleaved 2 of 5)". The page notes it |

## B2b.5 Verification

**Independent checks** (`verify-batch2b.mjs`, using no project code) against the **production** build: **15/15 matched**.

| Tool | Independently computed |
|---|---|
| Bandwidth | 1 GB at 100 Mbps = 8,589,934,592 bits → 85.9 s |
| Binary | “Hi” = 01001000 01101001; 10 = 1010; 11111111 = FF |
| Subnet | 192.168.10.37/26 → mask .192, network .0, broadcast .63, 62 usable hosts (.1–.62) |
| Unix | 1700000000 → 2023-11-14T22:13:20Z |
| UUID | Timestamp prefix 018bcfe56800 = exactly 1,700,000,000,000 ms |
| Base64 | “Hello, World!” → SGVsbG8sIFdvcmxkIQ==; € = E2 82 AC → 4oKs |
| Colour | #3159A5 → rgb(49, 89, 165), hsl(219, 54%, 42%), 6.77:1 (own WCAG maths) |
| Markdown | `<h1>` and `<strong>` output present |
| Password | 88-character set; ≈103 bits (≈102 excluding look-alikes) |
| Barcode | 400638133393 → check digit 1 → 4006381333931 (a known valid EAN-13) |
| Word counter | 9 words, 2 sentences, character counts with and without spaces |
| Cron | `*/15 9-17 * * 1-5` → 36 runs a day |
| JSON | Sorted output `{"a":[1,true,null],"b":2}` |
| Markdown to text | Output present |
| QR | Level H note present |

**Full interaction smoke test re-run on the production build:**
- The browser pane allowed localhost again, so I re-ran it on **56 calculators** (all except Internet Speed Test, which uses Cloudflare's network).
- Every result reacts to input, there were 0 crashes on empty or negative values, and 0 runtime errors.
- 42 pages render their method section.
- This also closes the "not re-tested" gap from Batch 2 (§B2.5).

**Suites:**

| Check | Result |
|---|---|
| Build | ✅ |
| `check-types` | ✅ 7/7 |
| Lint | ✅ 0 errors (59 pre-existing warnings) |
| `test:engines` | ✅ 33 known answers + 47 snapshots |
| `test:finance` | ✅ |
| HTML payload | ✅ |
| `test:seo` | ✅ 159 pages |
| Crawl diff vs Batch 2 | ✅ 0 metric differences |
| Batch 2 re-verification | ✅ 19/19 (Speed differs only in a trailing zero) |

## B2b.6 Remaining Phase 4 work

| Item | Scope |
|---|---|
| **Batch 3** | Structural template migration of the 39 custom calculators, one per change, with smoke and export re-tests |
| **Needs approval** | QR Wi-Fi escaping fix; ITF-14 validation; TVM "per period" label; moving inline formulas into tested functions |

---

# Bug fixes: QR Wi-Fi escaping and ITF-14 validation (2026-11-25)

Both bugs from §B2b.4 are fixed, with your approval. No calculation formulas were touched.

## QR Code Generator: Wi-Fi payload escaping

**File:** `components/calculators/QrCodeGenerator.tsx`.

**Change:** the network name and password are now backslash-escaped for `\ ; , : "`, as the Wi-Fi QR format (the ZXing convention read by phone scanners) requires:

```ts
const esc = (value: string) => value.replace(/([\;,:"])/g, "\$1");
return `WIFI:S:${esc(ssid)};T:${encryption};P:${esc(pass)};H:${hidden ? "true" : "false"};;`;
```

**Tested in the running app** (payload read through the tool's own "Copy Raw Content" button):

| Input | Payload |
|---|---|
| Name `Cafe;Guest,5G`, password `p:ss\word"1` | `WIFI:S:Cafe\;Guest\,5G;T:WPA;P:p\:ss\word\"1;H:false;;` ✅ every special character escaped, structure intact |
| Name `HomeNet`, password `simplepass123` | `WIFI:S:HomeNet;T:WPA;P:simplepass123;H:false;;` ✅ ordinary values unchanged |

## Barcode Generator: ITF-14 validation

**File:** `components/calculators/BarcodeGenerator.tsx`.

**Change:**
- The rule now matches JsBarcode's own ITF-14 implementation: **13 digits** (the library appends the check digit) or **14 digits whose last digit is the correct GS1 check digit** (weights 3, 1 alternating over the first 13).
- A new helper, `itf14CheckDigit`, mirrors the library's checksum.
- Previously any even number of digits passed, including values the library then refused to draw.
- The dropdown label changed from "ITF-14 (Even Numeric)" to "ITF-14 (13–14 digits)".

**Tested in the running app:**

| Input | Result |
|---|---|
| `1234` | ❌ "must be 13 digits … or 14 digits including a valid check digit" |
| `1540014128876` (13) | ✅ Renders; the drawn barcode reads **15400141288763** (library-appended check digit 3) |
| `15400141288763` (14, valid) | ✅ Accepted |
| `15400141288769` (14, wrong) | ❌ "ITF-14 check digit should be 3 for these first 13 digits" |
| `154001412887a` | ❌ Rejected |

**Independent check:** 1·3 + 5 + 4·3 + 0 + 0 + 1 + 4·3 + 1 + 2·3 + 8 + 8·3 + 7 + 6·3 = 97, so the check digit is 3. This agrees with both our helper and JsBarcode.

## Page content updated

- **QR method section:** the known-issue warning is replaced by a statement that special characters are escaped.
- **Barcode method section:** describes the 13/14-digit rule and the check digit.

## Verification

| Check | Result |
|---|---|
| Build | ✅ |
| `check-types` | ✅ 7/7 |
| Lint | ✅ 0 errors (59 pre-existing warnings) |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| HTML payload | ✅ |
| `test:seo` (production) | ✅ 159 pages |
| Batch 2b method checks | ✅ 15/15 |
| Updated text | ✅ Present on both pages in production |

**Status:** QR Code Generator and Barcode Generator remain **Passed with limitations** in §7. The limitation is only that their logic is inline, with no automated unit test. Both bugs are resolved.

---

# Batch 3a: template migration, first 12 custom calculators (2026-11-25)

Batch 3 moves the 39 custom calculators onto one shared page template. It is being delivered in groups. Batch 3a builds the shared pieces and migrates the 12 smallest calculators.

No formulas, engines, inputs, IDs, labels, H1 text, intro text, titles, descriptions or structured data were changed.

## B3.1 Shared template pieces

**`app/content.css`**: new component classes, defined once in CSS rather than repeated in every page's HTML.

| Class | Role |
|---|---|
| `cq-tool` | Page frame. Same width as the breadcrumb trail (`max-w-cq-xl`), so the H1 lines up under it |
| `cq-tool-header`, `cq-tool-title`, `cq-tool-intro` | Heading block: H1 in navy at the `cq-h1` size, intro in muted large body text, actions on the right from tablet width up |
| `cq-tool-panel` | Input card (same look as `Panel` on the shell tools) |
| `cq-tool-result` | Result card: light blue with a blue border (same look as `ResultPanel` on the shell tools) |
| `cq-tool-tile` | Small stat card inside a result area |
| `cq-tool-input` | Text field (same as `INPUT_CLASS`). Layout utilities on the element, such as `pl-8` for a `$` prefix, still apply |
| `cq-tool-action` | Header action button, such as Reset; 44px touch target |

**`components/tools/ToolUi.tsx`**: new `ToolHeader({ title, intro, actions })` component.

## B3.2 What each migrated calculator got

1. **Frame and header.**
   - The calculator's own container (previously varying between `max-w-4xl` and `max-w-7xl`) is replaced by `cq-tool`.
   - Its heading block is replaced by `ToolHeader`, with H1 and intro text exactly as before.
   - Removed:
     - The in-component **"Back to Tools"** link. It duplicated the breadcrumb trail directly above it, whose "Calculators" link goes to the same `/tools` page.
     - Decorative icons beside the H1.
   - **Reset buttons** that lived in the header now sit in the header's actions slot with the shared button style.
2. **Cards.** White bordered cards become `cq-tool-panel` (or `cq-tool-tile` for small stat cards). Legacy text fields become `cq-tool-input`.
3. **Result cards.** Solid blue (`bg-brand`) and dark (`bg-slate-900`) result cards with white text become the shared light `cq-tool-result`. Their inner text, tiles and dividers were recoloured to tokens, and decorative gradient or blur overlays were removed. Covered: Day of Week, Tip, Velocity, Time, Date, Age, and the Temperature tip box.
4. **Dead classes removed.** All `dark:` variants were removed: the site never sets the `.dark` class, so they never applied. Hard-coded `#0d141b` / `#4c739a` text colours now use tokens.
5. **Unused imports removed** (`Link`, `ArrowLeft`, title icons).

**Calculators migrated (12):** tip, temperature, day-of-week, word-counter, business-days, internet-speed-test, date-duration, password-generator, velocity, age, time, date.

**Tooling:** the migration was done by small reviewed codemods plus hand fixes for the Temperature cards and the Tip custom-tip field:
- `b3-codemod.cjs`: cards, inputs, dead classes
- `b3-header.cjs`: frame and header
- `b3-hero.cjs`: result-card recolouring, scoped to that card only
- `b3-imports.cjs`: unused imports

## B3.3 Verification

| Check | Result |
|---|---|
| Visual check, all 12 pages at desktop width | ✅ Consistent header, cards and result cards |
| Phone width (375px) | ✅ 0px horizontal overflow on all 12 |
| H1 | ✅ Exactly one per page; text identical to before; inside `.cq-tool .cq-tool-header` |
| Functional: Tip | ✅ $100 bill, 18%, 2 people gives $59.00 each, including $9.00 tip each. Header Reset restores $50.15 |
| Functional: Temperature | ✅ Header Reset restores 25 |
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 59 warnings, the same as before |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| Build | ✅ 165 pages |
| `test:seo` (production) | ✅ 159 pages |
| HTML payload | ✅ 13.0% below the original |
| Batch 2b method checks | ✅ 0 mismatches |
| Crawl diff vs Batch 2b, 159 URLs | ✅ No change in titles, descriptions, canonicals, H1 count, heading order or JSON-LD. Only difference: average page size 119,636 → 119,527 bytes |

## B3.4 Remaining for Batch 3

27 custom calculators:
- **Finance (15):** mortgage, salary, auto loan, amortization, compound interest, 401k, Roth IRA, stock, emergency fund, estate tax, TVM finance, student loan ×2, credit card, inflation.
- **Health (4):** BMI, calorie, body fat, ideal weight.
- **Other (8):** GPA, speed, bandwidth, binary, IP subnet, cron, QR code, barcode.

Proposed grouping:
- **3b:** the 4 health calculators and 4 of the others (GPA, speed, binary, bandwidth).
- **3c:** finance calculators with charts and exports, re-testing every CSV and PDF export.
- **3d:** cron, IP subnet, QR code and barcode, the largest components, with their export re-tests.

---

# Batch 3b: template migration, 8 more custom calculators (2026-11-25)

**Calculators migrated (8):** BMI, calorie, body fat, ideal weight, GPA, speed, binary converter, bandwidth.

They received the same treatment as Batch 3a:
- `cq-tool` frame and `ToolHeader`, with H1 and intro unchanged. Header Reset buttons on Body Fat and GPA.
- Shared panels, tiles and inputs.
- Dead `dark:` classes and the "Back to Tools" link removed; unused imports removed.

No formulas, engines, inputs, IDs, labels, titles, descriptions or structured data changed.

## B3b.1 Additions in this batch

- **Main result cards:** each page's primary score card is now the shared light result card (`cq-tool-result`), as on the shell tools:
  - BMI score
  - Daily maintenance calories
  - Average ideal weight
  - Cumulative GPA
  - Calculated speed (its gradient background was removed)
- **Body Fat:** its oversized decorative cards (`rounded-4xl`, decorative circles) and the dark "Measuring tip" box were moved onto the shared panel and result cards.
- **Legacy grey text is now tokenised in all 20 migrated files (3a and 3b):**
  - `text-slate-400/500/600` → `text-cq-text-muted`
  - `text-slate-700/800/900` → `text-cq-text`
  - Reason: `slate-400` measured about 2.4:1 contrast on the result cards, which fails WCAG AA.

## B3b.2 Bug found and fixed: GPA grade badge unreadable (display only)

**Cause:** the badge colour was built by string replacement from the score colour (`text-brand` → `bg-brand`). For GPAs in the 75–89% tier (for example 3.50/4.0, "Cum Laude"), the label was therefore blue text on a blue background. The green and yellow tiers also failed contrast, and their generated `bg-*-100` classes were not reliably emitted by Tailwind.

**Fix:** `getGpaColor` now returns explicit text and badge class pairs:
- green-700
- navy
- amber-700
- red-700

All four pairs on light backgrounds meet WCAG AA.

**Unchanged:** tier thresholds (90%, 75%, 60%) and labels.

**Verified:** 3.50/4.0 shows "Cum Laude" in navy (rgb 23,45,101) on white.

## B3b.3 Verification

| Check | Result |
|---|---|
| Visual check, all 8 pages at desktop width | ✅ |
| Phone width (375px) | ✅ No horizontal overflow on all 8 |
| H1 | ✅ One per page; text identical; inside `.cq-tool-header` |
| Results | ✅ BMI 23 for 160 lb at 5′10″ (22.96); speed 100 m in 10 s = 10 m/s = 36.00 km/h (22.37 mph); GPA 3.50 Cum Laude; calorie and ideal-weight values the same as before |
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 59 warnings, unchanged |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| Build | ✅ 165 pages |
| `test:seo` (production) | ✅ 159 pages |
| HTML payload | ✅ 13.0% below the original |
| Crawl diff vs Batch 3a, 159 URLs | ✅ Only the average page size changed: 119,527 → 119,436 bytes |
| Batch 2b method checks | ✅ 0 mismatches |
| Batch 2 method checks | 18/19 exact. Speed shows a format-only difference, explained below |

**Speed calculator format difference:** my checker expects `46.60 mph` / `40.50 knots`, and the page prints `46.6 mph` / `40.5 knots`. The numbers are identical; the page's formatter just drops trailing zeros. The method data file has not changed since Batch 2. This is a checker formatting artifact, not a content change.

## B3b.4 Remaining for Batch 3

19 custom calculators:
- **3c, finance (15):** mortgage, salary, auto loan, amortization, compound interest, 401k, Roth IRA, stock, emergency fund, estate tax, TVM finance, student loan ×2, credit card, inflation. Includes CSV/PDF export re-tests.
- **3d, largest (4):** cron, IP subnet, QR code, barcode.

---

# Batch 3c: template migration of the 15 finance calculators (2026-11-25)

**Calculators migrated (15):**
- Loans and mortgages: mortgage (and its 51 state pages), auto loan, amortization, student loan, student loan payoff, credit card payoff
- Investing and retirement: compound interest, 401(k), Roth IRA, stock profit
- Other: salary, emergency fund, estate tax, TVM finance, inflation

**Unchanged:** formulas, engines, inputs, IDs, labels, H1 and intro text, titles, descriptions, structured data and export file contents.

## B3c.1 What changed

- **Template:**
  - `cq-tool` frame and `ToolHeader`.
  - Mortgage state pages keep their dynamic H1, for example "Texas Mortgage Calculator".
  - Header actions moved to the shared buttons: Roth IRA and Inflation Reset; Credit Card Print, CSV, PDF and Reset.
  - Shared panels, tiles and text fields. The codemod now also recognises the finance calculators' `bg-bg-light` fields: 50 fields converted.
- **Result cards:** the main result is now the shared light `cq-tool-result` on:
  - Mortgage (payment donut and breakdown) and Auto Loan
  - Salary (annual net pay) and Roth IRA (final balance)
  - TVM result
  - The former solid-blue or dark cards on Compound Interest, 401(k), Emergency Fund, Estate Tax, Credit Card, Roth IRA and Inflation
- **Export buttons:**
  - New `cq-tool-action-primary` (filled blue) and the existing `cq-tool-action` (outlined) replace six different hand-styled CSV/PDF button looks.
  - **`PrintButton` itself now uses `cq-tool-action`.** This affects every Print button site-wide. It also gains `type="button"`.
- **Radii and decoration:**
  - Oversized radii (`rounded-2xl/3xl/4xl/[2.5rem]`) now use the template radius `rounded-cq-lg` in the migrated files.
  - Decorative corner circles were removed.
- **Status text contrast:** in all 35 migrated files, status colours at the 400/500 shades were raised to the 700 shade: `text-emerald`, `green`, `red` and `orange`, plus `amber`/`yellow` mapped to `amber-700`. 29 replacements. The 500 shades measure about 2.5–3.8:1 on white.

## B3c.2 Bugs found and fixed (display only)

| Calculator | Bug | Fix |
|---|---|---|
| TVM finance | The answer used gradient text from `brand` to `brand-600`. `brand-600` does not exist in the theme, so the gradient faded to transparent and the result was barely visible | Solid navy text. The value is unchanged ($2,886.68 for the default inputs) |
| Credit Card Payoff | *(introduced in this batch, caught before finishing)* The header script carried only `<button>` elements across, so the header's `<PrintButton>` was dropped | Restored as the first header action. I checked all 35 migrated files by comparing component counts against `HEAD`: the only other removals are decorative title icons, the Back link and its arrow |
| Roth IRA | At widths from 1024 to about 1500px, the Final Balance and Interest Earned tiles cut off their values, for example "$1,090,159.5…". This was already the case before this batch | Tiles use `text-2xl`, rising to `text-3xl` only on extra-wide screens, and wrap if needed. No value is clipped at 640, 1024, 1280 or 1536px |

## B3c.3 Verification

| Check | Result |
|---|---|
| Visual check of all 15 pages at desktop width | ✅ |
| Overflow at 375px and 1280px (16 pages, including `/mortgage-calculator/texas`) | ✅ No overflow |
| H1 | ✅ One per page; text identical |
| CSV exports (7) | ✅ All download with the same headers and rows. Mortgage month 1: $2,340 interest + $390.53 principal = $3,225.53. Credit card month 1: $78.75 interest + $171.25 principal on $250 |
| PDF exports (7) | ✅ All produce valid `%PDF-1.3` files: mortgage 368 KB, amortization 368 KB, auto loan 64 KB, Roth 42 KB, 401(k) 40 KB, credit card 29 KB, compound 12 KB |
| Print (13 calculators) | ✅ Every Print button calls the browser print dialog |
| Method sections | ✅ Present with worked examples on all 14 finance pages that have one; `#calculator` anchor present |
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 59 warnings, unchanged |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| Build | ✅ 165 pages |
| `test:seo` (production) | ✅ 159 pages |
| HTML payload | ✅ 13.0% below the original |
| Crawl diff vs Batch 3b | ✅ No SEO field changed. Average page 119,436 → 118,121 bytes; state mortgage pages about 3.3 KB smaller each |
| Batch 2b method checks | ✅ 0 mismatches |
| Batch 2 method checks | ✅ Only the known speed trailing-zero artifact (see B3b.3) |

## B3c.4 Remaining for Batch 3

**3d (4 calculators):** cron job scheduler, IP subnet, QR code generator and barcode generator. These are the largest components, with copy, PNG/SVG/PDF export and label-print re-tests.

---

# Batch 3d: template migration of the last 4 custom calculators (2026-11-25)

**Calculators migrated (4):** cron job scheduler, IP subnet, QR code generator, barcode generator.

**Batch 3 is complete:** all 39 custom calculators now render in the `cq-tool` frame with `ToolHeader`.

**Unchanged:** QR/barcode encoding, export formats and file names, formulas, IDs, labels, H1 and intro text, titles, descriptions and structured data.

## B3d.1 What changed

- **Template:**
  - `cq-tool` frame and `ToolHeader`; Cron Reset sits in the header actions.
  - Shared panels and text fields: 31 fields converted.
  - Oversized radii replaced; decorative circles removed.
- **Barcode header:** rebuilt by hand, because its mode-switch buttons contain arrow functions that the header script cannot parse.
  - The Simple / Product mode switch is now a labelled button group (`role="group"`, `aria-pressed`) in the header actions, with the same two options and helper text.
  - The frame keeps the original `print:px-0 print:py-0`, so printed labels are laid out exactly as before.
- **Barcode colour:**
  - The tool used its own indigo (`#4f46e5`, 36 class uses) instead of the site blue. Those classes now use `cq-blue` / `cq-blue-hover`. QR's one indigo button now uses `cq-blue`.
  - Not changed on purpose: the two canvas `fillStyle = "#4f46e5"` values that draw into exported label images, so exported files look the same as before.
- **QR and Cron titles:** the decorative icon inside the H1 and the blue-highlighted word are gone; the H1 text is identical.
- **Cron:**
  - The dark "Cron syntax" box is now the shared light result card.
  - The crontab terminal and platform code examples stay dark, as code blocks.
  - Inside them, grey text uses `slate-400`, and the expression uses `sky-300` instead of the darkened brand blue. The brand blue measured below 3:1 on the near-black background.
  - The status-colour contrast sweep (400/500 → 700) skips dark code blocks.

## B3d.2 Bug found and fixed (display only)

**IP Subnet Calculator, overlapping values:** at widths between roughly 768 and 1100px, the Subnet Mask value (for example `255.255.255.0`) ran into the Wildcard Mask label beside it. This was already the case before this batch: grid items had no `min-w-0`, and the mono values cannot wrap.

**Fix:** the value grids use `repeat(auto-fit, minmax(11rem, 1fr))`, so they drop to one column when there is no room. Values can wrap as a last resort. The field captions were orphan `<label>` elements with no control, and are now `<p>`.

## B3d.3 Verification

| Check | Result |
|---|---|
| Visual check of all 4 pages at desktop width | ✅ |
| Overflow at 375, 768, 1024 and 1280px (all 4 pages; IP subnet after calculating) | ✅ 0 overflow; no element extends past the viewport |
| H1 | ✅ One per page; text identical |
| IP subnet | ✅ 192.168.1.1/24: network 192.168.1.0, broadcast 192.168.1.255, mask 255.255.255.0, wildcard 0.0.0.255, 254 usable hosts |
| QR exports | ✅ `custom-qrcode.png` (PNG data URL); `custom-qrcode.svg` (SVG); `calquanta-qrcode.pdf` (`%PDF-1.3`, 790 KB); copy puts `https://www.calquanta.com` on the clipboard |
| Barcode exports | ✅ `barcode-label-CALQUANTA-128.png`; `barcode-CALQUANTA-128.svg` (`<svg`, 2.5 KB); label PDF 80×50 mm (`%PDF-1.3`, 323 KB); Print Current Label calls `print()`; Save to Inventory writes the `calquanta-barcode-inventory` local-storage entry. I deleted that test entry from the dev browser afterwards |
| Cron | ✅ Copy puts `0 9 * * *` on the clipboard; header Reset works |
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 59 warnings, unchanged |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| Build | ✅ 165 pages |
| `test:seo` (production) | ✅ 159 pages |
| HTML payload | ✅ 13.0% below the original |
| Crawl diff vs Batch 3c | ✅ Only the average page size changed: 118,121 → 118,066 bytes |
| Batch 2b method checks | ✅ 0 mismatches |
| Batch 2 method checks | ✅ Only the known speed trailing-zero artifact |
| Coverage | ✅ All 39 custom pages contain `cq-tool`; 39 files use `ToolHeader`; 0 "Back to Tools" links and 0 `dark:` classes left in migrated calculators |

## Batch 3 summary

| | Count |
|---|---|
| Custom calculators migrated to the shared template | 39 of 39, plus the 51 state mortgage pages |
| Shared pieces added | `ToolHeader`; `cq-tool`, `-header`, `-title`, `-intro`, `-panel`, `-result`, `-tile`, `-input`, `-action`, `-action-primary`; `PrintButton` restyled |
| Display bugs found and fixed | 6 |
| SEO fields changed | 0 |
| Average page size | 119,636 → 118,066 bytes |

The 6 display bugs:
- GPA badge unreadable
- TVM answer nearly invisible
- Roth IRA tiles clipped values
- IP subnet values overlapped
- Credit Card Print button dropped by my script (caught and restored)
- Barcode header mangled by my script (caught and rebuilt)

**Not covered by Batch 3:**
- The `*Content.tsx` explanatory sections below each calculator still use their original styles; some include dark callout boxes.
- The 18 shell tools use `ToolFrame` at `max-w-cq-lg`, while custom tools use the breadcrumb width `max-w-cq-xl`.

---

# Phase 4 completion: content sections and shell width (2026-11-25)

This closes the two items left open after Batch 3.

## C.1 Standard-template calculators now share the frame width

`ToolFrame` in `components/tools/ToolUi.tsx` now renders `<div className="cq-tool">` plus `<ToolHeader>`:
- It previously rendered its own `max-w-cq-lg` container with an inline H1 and intro.
- All 18 standard-template calculators now use the same `max-w-cq-xl` frame and heading block as the 39 custom ones, aligned with the breadcrumb trail.
- H1 and intro text are unchanged.

## C.2 Explanatory content sections moved to tokens

**Scope:** 38 files — 36 `*Content.tsx` components, plus `MortgageInfo.tsx` and `StateMortgageExample.tsx`. Codemod: `b3-content.cjs`.

**New classes in `app/content.css`:**

| Class | Purpose |
|---|---|
| `cq-subheading` | H3s |
| `cq-callout` | Neutral example and info boxes |
| `cq-callout-accent` | Blue-tinted boxes |
| `cq-prose` | Body copy rhythm, bullets, emphasis, links |
| Inline `<code>` style | Code inside content paragraphs and list items |

**What changed:**
- **Headings:** every content `<h2>` now uses `cq-heading` and every `<h3>` uses `cq-subheading`, replacing about a dozen ad-hoc size, weight and colour combinations.
- **`prose` → `cq-prose`:** the Tailwind typography plugin is **not installed**, so `prose` never did anything. As a result, bulleted lists rendered with no bullets and paragraphs had no spacing. `cq-prose` now provides both.
- **Boxes:**
  - Grey example boxes → `cq-callout`.
  - `bg-brand/5` boxes → `cq-callout-accent`.
  - Small white cards → `cq-tool-tile`.
  - The large white wrapper cards around entire sections (Time, Date, Day of Week, Velocity, Credit Card) were removed; their content now sits directly in the content column, like every other page.
- **Dark call-to-action sections (6):** Body Fat, Credit Card, Cron, Inflation, Roth IRA and Temperature now use `cq-callout-accent`. Decorative overlays removed; text, badges and icons kept.
- **Colours:**
  - Grey text → `text-cq-text` / `text-cq-text-muted`.
  - Status text (400–600 shades) → the 700 shade.
  - `text-slate-300` → muted.
  - Legacy hex colours → tokens.
  - 498 dead `dark:` classes removed.
- **Credit Card:** used the blog-only `cq-section-heading` / `cq-panel` classes; now uses `cq-heading` / `cq-callout`. Those blog classes themselves are unchanged, since blog pages are out of scope.

## C.3 Text-rendering bugs fixed (no wording changes)

| Bug | Where | Fix |
|---|---|---|
| Markdown shown as raw symbols | 23 content files; 69 instances, about 76 counting spans that wrap across lines. For example "Our \*\*Stock Profit Calculator\*\* helps…" and "(e.g., \`/64\`)" | `**…**` → `<strong>`; `` `…` `` → `<code>` (6 instances, Binary and IP Subnet). The words are unchanged |
| Missing spaces between words, already on the live site | 22 places, for example "360).Rate is…", "Begin Modeassumes…", "youreffective tax rate", "Medicare.Social Security…". These are lines where a `<strong>` began or ended a source line: JSX drops that line break, so the words ran together | Added `{" "}` at each one (script `b3-jsxspace.cjs`). Twelve more were needed by the new `<strong>` tags. I reviewed all 34 |
| Credit Card FAQ lost its marker class | *Caught during this pass:* the codemod treated the FAQ `<details>` as cards and moved `content-faq-item` out of first position, so the payload test found FAQs on 83 pages instead of 84 | Class order restored; back to 84 |

## C.4 Verification

| Check | Result |
|---|---|
| All 57 calculators at 375px and 1280px | ✅ 0 overflow; exactly one H1; `.cq-tool` present; at 1280px the frame's left edge exactly matches the breadcrumb trail on every page |
| Visual checks | ✅ Time (former wrapper card and example boxes), Body Fat (CTA), IP Subnet (inline code, restored space "The Subnet Mask"), Percentage (shell tool at the new width) |
| Live HTML | ✅ "Our <strong>Stock Profit Calculator</strong>"; 0 literal `**` on 7 sampled pages |
| `check-types` | ✅ |
| Lint | ✅ 0 errors; 59 warnings, unchanged |
| `test:engines` | ✅ 33 + 47 |
| `test:finance` | ✅ |
| Build | ✅ 165 pages |
| `test:seo` (production) | ✅ 159 pages |
| HTML payload | ✅ 13.0% below the original; native FAQ answers on 84 pages |
| Crawl diff vs Batch 3d | ✅ No SEO field changed. Average page 118,066 → 116,212 bytes; state mortgage pages about 5.2 KB smaller each |
| Batch 2b method checks | ✅ 0 mismatches |
| Batch 2 method checks | ✅ Only the known speed trailing-zero artifact |

## Phase 4 status

All calculator pages — 57 tools plus 51 state mortgage pages — now share one frame, header, input and result cards, action buttons and content styling.

**Still outside Phase 4:** the blog articles. They use `cq-section-heading`, `cq-panel` and `cq-article-*`, which keep their legacy slate styling.
