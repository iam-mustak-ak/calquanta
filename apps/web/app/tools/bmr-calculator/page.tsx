import Link from "next/link";
import { calculateBmr } from "@workspace/health-fitness-engines";
import { BmrCalculator } from "@/components/calculators/BmrCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/bmr-calculator";
export const metadata = toolMetadata(path);

// Average BMR by age, computed with the calculator's own engine for reference heights/weights.
const AGE_ROWS = [20, 30, 40, 50, 60, 70].map((age) => {
    const w = calculateBmr({ weight: 140, height: 64, age, gender: "female", unit: "imperial" })!;
    const m = calculateBmr({ weight: 180, height: 70, age, gender: "male", unit: "imperial" })!;
    return [`${age}`, `${w.mifflinStJeor.toLocaleString("en-US")} kcal`, `${m.mifflinStJeor.toLocaleString("en-US")} kcal`];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="BMR Calculator"
            tool={<BmrCalculator />}
            faqs={[
                {
                    question: "What is BMR?",
                    answer: "Basal metabolic rate (BMR) is the number of calories your body uses at complete rest to keep you alive: breathing, circulation, temperature control and cell repair. It is usually 60–70% of the calories you burn in a day.",
                },
                {
                    question: "How do I calculate my BMR?",
                    answer: "The Mifflin-St Jeor equation is the most widely recommended: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5 for men, or − 161 for women. A 30-year-old man who weighs 80 kg and is 180 cm tall has a BMR of 800 + 1,125 − 150 + 5 = 1,780 calories a day.",
                },
                {
                    question: "What is the difference between BMR and TDEE?",
                    answer: "BMR is what you burn at rest. TDEE (total daily energy expenditure) adds digestion, daily movement and exercise, and is estimated by multiplying BMR by an activity factor from 1.2 (sedentary) to 1.9 (very active). Eat about your TDEE to maintain weight.",
                },
                {
                    question: "Which BMR formula is most accurate?",
                    answer: "Studies comparing equations with measured metabolic rate find Mifflin-St Jeor the most accurate for most adults. Katch-McArdle can be better for lean, muscular people because it uses lean body mass, but only if your body-fat percentage is accurate. Harris-Benedict tends to slightly overestimate.",
                },
                {
                    question: "Can I increase my BMR?",
                    answer: "Building muscle through strength training raises BMR modestly, because muscle uses more energy at rest than fat. BMR falls with age and with weight loss, which is one reason calorie needs drop as you lose weight.",
                },
            ]}
        >
            <ContentBlock heading="Average BMR by age (Mifflin-St Jeor)">
                <p>For a woman 5 ft 4 in and 140 lb, and a man 5 ft 10 in and 180 lb. BMR drops by about 50 calories a day each decade.</p>
                <SimpleTable headers={["Age", "Woman (140 lb)", "Man (180 lb)"]} rows={AGE_ROWS} />
                <p>
                    Turn your BMR into a daily calorie goal with the <Link className="text-brand underline" href="/tools/calorie-calculator">Calorie Calculator</Link>, split it into protein, carbs and fat with the <Link className="text-brand underline" href="/tools/macro-calculator">Macro Calculator</Link>, or estimate your body-fat percentage with the <Link className="text-brand underline" href="/tools/body-fat-calculator">Body Fat Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
