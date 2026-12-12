// Calculation methods, batch 3 (server-only). Same rules as calculation-methods.ts: formulas
// transcribed from the code each calculator runs (source cited per entry), worked examples
// computed by that code at build time.
import { calculateBmr } from "@workspace/health-fitness-engines";
import { calculateCd, calculateDebtPayoff } from "@workspace/financial-engines";
import { discount, margin, salesTax } from "@/lib/pricing";
import { describe, formatFraction, fractionOp, toMixed } from "@/lib/math-tools";
import { format12, format24, letterGrade, parse24, weightedAverage } from "@/lib/grades";
import type { CalculationMethodData } from "./calculation-methods";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const num = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });

const HEALTH_NOTE = "This is a general estimate, not a diagnosis or medical advice. Discuss your results with a qualified healthcare professional before acting on them.";

export const batch3Methods: Record<string, () => CalculationMethodData> = {
    // packages/health-fitness-engines/src/bmr.ts
    "/tools/bmr-calculator": () => {
        const r = calculateBmr({ weight: 80, height: 180, age: 30, gender: "male", unit: "metric", bodyFatPercent: 15 })!;
        return {
            title: "How BMR is calculated",
            intro: "The calculator applies three published equations to your weight, height, age and sex. Mifflin-St Jeor is shown as the main result, and your daily calories at each activity level multiply it by a standard activity factor.",
            formulas: [
                { label: "Mifflin-St Jeor", expression: "BMR = 10W + 6.25H − 5A + 5 (men) or − 161 (women)" },
                { label: "Revised Harris-Benedict", expression: "men: 88.362 + 13.397W + 4.799H − 5.677A;  women: 447.593 + 9.247W + 3.098H − 4.330A" },
                { label: "Katch-McArdle", expression: "BMR = 370 + 21.6 × W × (1 − body fat % ÷ 100)" },
                { label: "Daily calories (TDEE)", expression: "TDEE = BMR × activity factor (1.2, 1.375, 1.55, 1.725 or 1.9)" },
            ],
            variables: [
                { symbol: "W", meaning: "Weight in kilograms (pounds × 0.453592)" },
                { symbol: "H", meaning: "Height in centimetres (inches × 2.54)" },
                { symbol: "A", meaning: "Age in years" },
            ],
            example: {
                scenario: "Man, 30 years, 80 kg, 180 cm, 15% body fat, moderately active.",
                steps: [
                    `Mifflin-St Jeor = 800 + 1,125 − 150 + 5 = ${num(r.mifflinStJeor, 0)} kcal.`,
                    `Harris-Benedict = 88.362 + 1,071.76 + 863.82 − 170.31 ≈ ${num(r.harrisBenedict, 0)} kcal.`,
                    `Katch-McArdle = 370 + 21.6 × 68 kg lean mass ≈ ${num(r.katchMcArdle ?? 0, 0)} kcal.`,
                    `TDEE = ${num(r.mifflinStJeor, 0)} × 1.55 ≈ ${num(r.tdee.moderate, 0)} kcal.`,
                ],
                result: `BMR ≈ ${num(r.mifflinStJeor, 0)} kcal a day at rest, about ${num(r.tdee.moderate, 0)} kcal with moderate activity.`,
            },
            notes: [
                "Equations are population averages; measured BMR can differ by 10% or more.",
                HEALTH_NOTE,
            ],
        };
    },
    // packages/financial-engines/src/debt-payoff-calculator.ts
    "/tools/debt-payoff-calculator": () => {
        const debts = [
            { name: "Card", balance: 3000, apr: 24, minPayment: 90 },
            { name: "Loan", balance: 1000, apr: 6, minPayment: 40 },
        ];
        const a = calculateDebtPayoff(debts, 400, "avalanche");
        const s = calculateDebtPayoff(debts, 400, "snowball");
        return {
            title: "How the payoff plan is calculated",
            intro: "The calculator simulates your debts month by month until every balance reaches zero. Your total monthly payment stays the same, so each time a debt is paid off its minimum payment rolls into the next focus debt.",
            formulas: [
                { label: "Monthly interest", expression: "interest = balance × APR ÷ 12 ÷ 100" },
                { label: "Payments each month", expression: "every debt: min(minimum, balance);  focus debt: everything left of the monthly budget" },
                { label: "Focus order", expression: "snowball: smallest starting balance first;  avalanche: highest APR first" },
            ],
            variables: [
                { symbol: "budget", meaning: "Your total monthly payment across all debts (at least the sum of minimums)" },
            ],
            example: {
                scenario: "A $3,000 card at 24% (minimum $90) and a $1,000 loan at 6% (minimum $40), paying $400 a month.",
                steps: [
                    `Month 1 interest: card $3,000 × 24% ÷ 12 = $60; loan $1,000 × 6% ÷ 12 = $5.`,
                    `Avalanche puts the extra $270 on the card and clears it in month ${a.order[0]!.paidOffMonth}; total interest ${usd(a.totalInterest)}.`,
                    `Snowball puts the extra $270 on the loan and clears it in month ${s.order[0]!.paidOffMonth}; total interest ${usd(s.totalInterest)}.`,
                ],
                result: `Avalanche: debt-free in ${a.months} months. Snowball: ${s.months} months. The avalanche saves ${usd(s.totalInterest - a.totalInterest)} in interest.`,
            },
            notes: [
                "APRs are fixed and no new charges are added.",
                "Interest is charged monthly at APR ÷ 12; card issuers use a daily rate, so their figures differ slightly.",
            ],
        };
    },
    // apps/web/lib/pricing.ts (salesTax)
    "/tools/sales-tax-calculator": () => {
        const add = salesTax(250, 8.2, "add");
        const back = salesTax(add.afterTax, 8.2, "remove");
        return {
            title: "How sales tax is calculated",
            intro: "Sales tax is a percentage of the pre-tax price. To reverse it, divide the tax-inclusive total by one plus the rate.",
            formulas: [
                { label: "Add tax", expression: "tax = price × rate ÷ 100;  total = price + tax" },
                { label: "Remove tax (reverse)", expression: "price = total ÷ (1 + rate ÷ 100);  tax = total − price" },
                { label: "Rate for a state", expression: "rate = state rate + average local rate (or your exact local rate)" },
            ],
            variables: [{ symbol: "rate", meaning: "Combined sales tax rate in percent" }],
            example: {
                scenario: "A $250 purchase in Texas at the state rate (6.25%) plus the average local rate (1.95%) = 8.2%.",
                steps: [
                    `Tax = $250 × 0.082 = ${usd(add.tax)}.`,
                    `Total = $250 + ${usd(add.tax)} = ${usd(add.afterTax)}.`,
                    `Reverse: ${usd(add.afterTax)} ÷ 1.082 = ${usd(back.beforeTax)}.`,
                ],
                result: `${usd(add.afterTax)} total, of which ${usd(add.tax)} is tax.`,
            },
            notes: [
                "Amounts are rounded to the cent. Retailers may round per item, so receipts can differ by a cent.",
                "State and average local rates are from the Tax Foundation as of July 1, 2026; your city's rate may be higher or lower.",
            ],
        };
    },
    // apps/web/lib/pricing.ts (margin)
    "/tools/margin-calculator": () => {
        const r = margin(60, { price: 100 })!;
        const t = margin(60, { marginPct: 40 })!;
        return {
            title: "How margin and markup are calculated",
            intro: "Margin and markup use the same profit, measured against different bases: margin against the selling price, markup against the cost.",
            formulas: [
                { label: "Gross profit", expression: "profit = price − cost" },
                { label: "Margin", expression: "margin % = profit ÷ price × 100" },
                { label: "Markup", expression: "markup % = profit ÷ cost × 100" },
                { label: "Price for a target", expression: "price = cost ÷ (1 − margin ÷ 100)  or  price = cost × (1 + markup ÷ 100)" },
            ],
            variables: [{ symbol: "cost", meaning: "What the item costs you, including freight" }],
            example: {
                scenario: "An item costs $60 and sells for $100.",
                steps: [
                    `Profit = $100 − $60 = ${usd(r.profit)}.`,
                    `Margin = $40 ÷ $100 = ${num(r.marginPct)}%.`,
                    `Markup = $40 ÷ $60 = ${num(r.markupPct)}%.`,
                    `For a 40% margin on a $60 cost: $60 ÷ 0.6 = ${usd(t.price)}.`,
                ],
                result: `A ${num(r.marginPct)}% margin is a ${num(r.markupPct)}% markup.`,
            },
            notes: ["Gross margin ignores operating costs such as rent, wages and marketing."],
        };
    },
    // apps/web/lib/pricing.ts (discount)
    "/tools/discount-calculator": () => {
        const d = discount(100, 20, 10, 0, 8);
        return {
            title: "How the discount is calculated",
            intro: "Each discount is applied in turn: the percent off, then any extra percent off on the reduced price, then any coupon amount. Tax is added to the final price.",
            formulas: [
                { label: "Sale price", expression: "sale = price × (1 − d1) × (1 − d2) − coupon" },
                { label: "Savings", expression: "saved = price − sale;  total % off = saved ÷ price × 100" },
                { label: "With tax", expression: "total = sale × (1 + tax rate)" },
            ],
            variables: [
                { symbol: "d1, d2", meaning: "First and extra discounts as decimals (25% = 0.25)" },
            ],
            example: {
                scenario: "A $100 item at 20% off, with an extra 10% off at checkout and 8% sales tax.",
                steps: [
                    "After 20% off: $100 × 0.8 = $80.00.",
                    `After the extra 10% off: $80 × 0.9 = ${usd(d.finalPrice)}.`,
                    `Saved ${usd(d.saved)}, which is ${num(d.totalPercentOff)}% off overall.`,
                    `With 8% tax: ${usd(d.finalPrice)} × 1.08 = ${usd(d.afterTax ?? 0)}.`,
                ],
                result: `You pay ${usd(d.afterTax ?? 0)}; stacked discounts give ${num(d.totalPercentOff)}% off, not 30%.`,
            },
            notes: ["Some stores apply coupons before percentage discounts, which changes the result slightly."],
        };
    },
    // packages/financial-engines/src/cd-calculator.ts
    "/tools/cd-calculator": () => {
        const r = calculateCd({ deposit: 10000, rate: 4.25, termMonths: 24, taxRate: 22 });
        return {
            title: "How CD interest is calculated",
            intro: "Banks quote APY, which already includes compounding, so the calculator grows your deposit by the APY for each year of the term (and a fraction of a year for partial terms). If you enter an interest rate instead, it is converted to APY first.",
            formulas: [
                { label: "Balance at maturity", expression: "balance = deposit × (1 + APY ÷ 100)^(months ÷ 12)" },
                { label: "Rate to APY", expression: "APY = (1 + rate ÷ n)^n − 1,  n = 365 daily, 12 monthly, 4 quarterly, 1 annually" },
                { label: "After-tax interest", expression: "after-tax = interest × (1 − tax rate ÷ 100)" },
            ],
            variables: [{ symbol: "APY", meaning: "Annual percentage yield, the effective yearly return including compounding" }],
            example: {
                scenario: "$10,000 in a 2-year CD at 4.25% APY, in the 22% tax bracket.",
                steps: [
                    `Balance = $10,000 × 1.0425² = ${usd(r.finalBalance)}.`,
                    `Interest = ${usd(r.finalBalance)} − $10,000 = ${usd(r.interest)}.`,
                    `Tax at 22% = ${usd(r.tax)}, leaving ${usd(r.afterTaxInterest)}.`,
                ],
                result: `The CD matures at ${usd(r.finalBalance)}, earning ${usd(r.interest)} (${usd(r.afterTaxInterest)} after tax).`,
            },
            notes: [
                "Assumes interest is left in the CD until maturity and there is no early withdrawal penalty.",
                "Tax uses one flat rate for the whole interest; in reality it is due each year as interest is credited.",
            ],
        };
    },
    // apps/web/lib/math-tools.ts (fractionOp, simplify)
    "/tools/fraction-calculator": () => {
        const add = fractionOp({ n: 3, d: 4 }, "+", { n: 5, d: 6 })!;
        return {
            title: "How fractions are calculated",
            intro: "Mixed numbers and decimals are first turned into fractions. The calculator then applies the standard rule for each operation and reduces the result by the greatest common divisor.",
            formulas: [
                { label: "Add / subtract", expression: "a/b ± c/d = (a × L/b ± c × L/d) / L,  L = least common denominator of b and d" },
                { label: "Multiply", expression: "a/b × c/d = (a × c) / (b × d)" },
                { label: "Divide", expression: "a/b ÷ c/d = a/b × d/c = (a × d) / (b × c)" },
                { label: "Simplify", expression: "n/d = (n ÷ g) / (d ÷ g),  g = GCD(n, d)" },
            ],
            variables: [{ symbol: "LCD", meaning: "Least common denominator: LCD(b, d) = b × d ÷ GCD(b, d)" }],
            example: {
                scenario: "Add 3/4 + 5/6.",
                steps: add.steps,
                result: `3/4 + 5/6 = ${formatFraction(add.result)} = ${toMixed(add.result)}.`,
            },
            notes: ["Decimals with up to 9 decimal places are converted exactly, e.g. 0.75 = 3/4."],
        };
    },
    // apps/web/lib/math-tools.ts (describe)
    "/tools/standard-deviation-calculator": () => {
        const s = describe([2, 4, 4, 4, 5, 5, 7, 9])!;
        return {
            title: "How standard deviation is calculated",
            intro: "The calculator finds the mean, measures how far each value is from it, averages the squared distances to get the variance, and takes the square root.",
            formulas: [
                { label: "Mean", expression: "x̄ = Σx ÷ n" },
                { label: "Sample variance", expression: "s² = Σ(x − x̄)² ÷ (n − 1)" },
                { label: "Population variance", expression: "σ² = Σ(x − μ)² ÷ N" },
                { label: "Standard deviation", expression: "s = √s²,  σ = √σ²;  standard error = s ÷ √n" },
            ],
            variables: [{ symbol: "n, N", meaning: "Number of values in the sample or population" }],
            example: {
                scenario: "Data: 2, 4, 4, 4, 5, 5, 7, 9.",
                steps: [
                    `Mean = ${num(s.sum)} ÷ ${s.count} = ${num(s.mean)}.`,
                    `Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16; sum = ${num(s.sumSquares)}.`,
                    `Population variance = ${num(s.sumSquares)} ÷ 8 = ${num(s.populationVariance)}; σ = ${num(s.populationSd)}.`,
                    `Sample variance = ${num(s.sumSquares)} ÷ 7 = ${num(s.sampleVariance ?? 0, 4)}; s = ${num(s.sampleSd ?? 0, 4)}.`,
                ],
                result: `σ = ${num(s.populationSd)} (population) and s ≈ ${num(s.sampleSd ?? 0, 4)} (sample).`,
            },
            notes: ["The sample formula needs at least 2 values.", "Median is the middle value of the sorted data (the average of the two middle values for an even count)."],
        };
    },
    // apps/web/lib/grades.ts (weightedAverage, pointsAverage, letterGrade)
    "/tools/grade-calculator": () => {
        const items = [{ grade: 92, weight: 20 }, { grade: 85, weight: 15 }, { grade: 78, weight: 25 }, { grade: 88, weight: 15 }];
        const w = weightedAverage(items)!;
        const l = letterGrade(w.average);
        return {
            title: "How your grade is calculated",
            intro: "In weighted mode each category counts in proportion to its weight, divided by the weight graded so far, so the result is your grade right now. In points mode every point counts equally.",
            formulas: [
                { label: "Weighted grade", expression: "grade = Σ(category grade × weight) ÷ Σ(weight)" },
                { label: "Points grade", expression: "grade = Σ(points earned) ÷ Σ(points possible) × 100" },
                { label: "Letter grade", expression: "A 93+, A− 90+, B+ 87+, B 83+, B− 80+, C+ 77+, C 73+, C− 70+, D+ 67+, D 63+, D− 60+, F below 60" },
            ],
            variables: [{ symbol: "weight", meaning: "Share of the course grade from the syllabus, in percent" }],
            example: {
                scenario: "Homework 92% (20%), quizzes 85% (15%), midterm 78% (25%), project 88% (15%); 75% of the course graded.",
                steps: [
                    "Weighted points = 92 × 20 + 85 × 15 + 78 × 25 + 88 × 15 = 1,840 + 1,275 + 1,950 + 1,320 = 6,385.",
                    `Divide by the weight graded: 6,385 ÷ ${num(w.totalWeight)} = ${num(w.average, 2)}%.`,
                ],
                result: `Current grade ${num(w.average, 2)}%, a ${l.letter} (${l.gpa.toFixed(1)} GPA points).`,
            },
            notes: ["Letter cutoffs and rounding vary by school; check your syllabus.", "Extra credit can be entered as a grade above 100%."],
        };
    },
    // apps/web/lib/grades.ts (parse24, parse12, format12, format24)
    "/tools/military-time-converter": () => {
        const t = parse24("2145")!;
        return {
            title: "How military time is converted",
            intro: "Military time counts hours from 00 to 23 after midnight and writes them as four digits with no colon. Converting only changes the hour; minutes stay the same.",
            formulas: [
                { label: "Military → standard", expression: "hour 0 → 12 AM;  1–11 → AM;  12 → 12 PM;  13–23 → hour − 12, PM" },
                { label: "Standard → military", expression: "12 AM → 00;  1–11 AM → same hour;  12 PM → 12;  1–11 PM → hour + 12" },
            ],
            variables: [{ symbol: "HHMM", meaning: "Two-digit hour (00–23) followed by two-digit minutes (00–59)" }],
            example: {
                scenario: "Convert 2145 to standard time.",
                steps: ["Hour 21 is after 12, so it is PM.", "21 − 12 = 9; the minutes stay 45."],
                result: `2145 = ${format12(t)}, and ${format12(t)} = ${format24(t)}.`,
            },
            notes: ["2400 is accepted and read as midnight (0000).", "Seconds are not used."],
        };
    },
};
