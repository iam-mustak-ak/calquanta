// Calculation methods, batch 3 (server-only). Same rules as calculation-methods.ts: formulas
// transcribed from the code each calculator runs (source cited per entry), worked examples
// computed by that code at build time.
import { calculateBmr } from "@workspace/health-fitness-engines";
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
};
