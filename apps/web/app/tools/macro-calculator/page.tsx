import Link from "next/link";
import { MACRO_PRESETS, macrosFromCalories } from "@workspace/health-fitness-engines";
import { MacroCalculator } from "@/components/calculators/MacroCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/macro-calculator";
export const metadata = toolMetadata(path);

const PRESET_ROWS = (
    [
        ["Balanced", "balanced", "General health, maintenance"],
        ["High protein", "high_protein", "Fat loss while keeping muscle, strength training"],
        ["Low carb", "low_carb", "Appetite control, lower-carb preference"],
        ["Keto", "keto", "Ketogenic diet (under about 50 g carbs a day)"],
    ] as const
).map(([label, key, use]) => {
    const s = MACRO_PRESETS[key];
    return [label, `${s.protein} / ${s.carbs} / ${s.fat}`, use];
});

const CALORIE_ROWS = [1500, 1800, 2000, 2200, 2500, 3000].map((kcal) => {
    const m = macrosFromCalories(kcal, MACRO_PRESETS.balanced);
    const hp = macrosFromCalories(kcal, MACRO_PRESETS.high_protein);
    return [`${kcal.toLocaleString("en-US")} kcal`, `${m.protein} g / ${m.carbs} g / ${m.fat} g`, `${hp.protein} g / ${hp.carbs} g / ${hp.fat} g`];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Macro Calculator"
            tool={<MacroCalculator />}
            faqs={[
                {
                    question: "How do I calculate my macros?",
                    answer: "First estimate your daily calories: BMR from the Mifflin-St Jeor equation × an activity factor, minus about 500 kcal to lose 1 lb a week or plus 250–500 kcal to gain. Then multiply calories by each macro's percentage and divide by its calories per gram: 4 for protein and carbs, 9 for fat. At 2,000 kcal and 30/40/30, that is 150 g protein, 200 g carbs and 67 g fat.",
                },
                {
                    question: "What is the best macro ratio for weight loss?",
                    answer: "The calorie deficit drives weight loss more than the ratio does. A higher protein share (around 30–40% of calories, or 1.6–2.2 g per kg of body weight) helps you keep muscle and feel full while losing fat. Pick a split you can stick to: balanced, high protein, low carb and keto can all work with a deficit.",
                },
                {
                    question: "How much protein do I need a day?",
                    answer: "The RDA for adults is 0.8 g per kg (0.36 g per lb) of body weight, which prevents deficiency. People who strength train or are losing fat often aim for 1.4–2.0 g per kg. A 175 lb (79 kg) person would eat about 110–160 g of protein a day in that range.",
                },
                {
                    question: "What are keto macros?",
                    answer: "A typical ketogenic split is about 70% fat, 25% protein and 5% carbs, which keeps net carbs around 20–50 g a day. At 1,800 kcal that is roughly 140 g fat, 113 g protein and 23 g carbs.",
                },
                {
                    question: "Should I count macros or just calories?",
                    answer: "Calories decide whether you gain or lose weight. Macros decide what that weight is made of and how you feel. Tracking protein plus total calories is a simple middle ground for most people.",
                },
            ]}
        >
            <ContentBlock heading="Common macro splits (protein / carbs / fat)">
                <SimpleTable headers={["Diet", "% of calories", "Often used for"]} rows={PRESET_ROWS} />
            </ContentBlock>
            <ContentBlock heading="Macros by calorie target">
                <p>Grams per day of protein / carbs / fat. Balanced is 30/40/30 and high protein is 40/30/30.</p>
                <SimpleTable headers={["Daily calories", "Balanced", "High protein"]} rows={CALORIE_ROWS} />
                <p>
                    See all your calorie goals with the <Link className="text-brand underline" href="/tools/calorie-calculator">Calorie Calculator</Link>, check your body composition with the <Link className="text-brand underline" href="/tools/body-fat-calculator">Body Fat Calculator</Link>, or find a healthy weight range with the <Link className="text-brand underline" href="/tools/ideal-weight-calculator">Ideal Weight Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
