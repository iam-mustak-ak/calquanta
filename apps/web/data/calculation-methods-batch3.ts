// Calculation methods, batch 3 (server-only). Same rules as calculation-methods.ts: formulas
// transcribed from the code each calculator runs (source cited per entry), worked examples
// computed by that code at build time.
import { calculateBmr } from "@workspace/health-fitness-engines";
import { calculateDebtPayoff } from "@workspace/financial-engines";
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
};
