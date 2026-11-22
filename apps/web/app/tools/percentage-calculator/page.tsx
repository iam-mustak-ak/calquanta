import Link from "next/link";
import { PercentageCalculator } from "@/components/calculators/PercentageCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/percentage-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Percentage Calculator"
            tool={<PercentageCalculator />}
            faqs={[
                {
                    question: "How do I calculate a percentage of a number?",
                    answer: "Divide the percentage by 100 and multiply by the number. For example, 20% of 150 is 0.20 × 150 = 30.",
                },
                {
                    question: "How do I calculate percentage increase?",
                    answer: "Subtract the original value from the new value, divide by the original value and multiply by 100. Going from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase.",
                },
                {
                    question: "What is the difference between percentage change and percentage difference?",
                    answer: "Percentage change compares a new value to an original one, so direction matters. Percentage difference compares two values with no starting point by dividing the gap by their average, so 40 vs 60 and 60 vs 40 both give 40%.",
                },
                {
                    question: "How do I find the original price before a discount?",
                    answer: "Divide the sale price by (1 − discount ÷ 100). A $60 item after 25% off was originally 60 ÷ 0.75 = $80. To undo a percentage increase, divide by (1 + increase ÷ 100).",
                },
                {
                    question: "Why doesn't a 10% increase followed by a 10% decrease return to the start?",
                    answer: "Because the decrease applies to the larger number. 100 increased by 10% is 110, and 110 decreased by 10% is 99.",
                },
            ]}
        >
            <ContentBlock heading="Percentage formulas">
                <SimpleTable
                    headers={["Question", "Formula", "Example"]}
                    rows={[
                        ["What is X% of Y?", "X ÷ 100 × Y", "15% of 80 = 12"],
                        ["X is what % of Y?", "X ÷ Y × 100", "12 is 15% of 80"],
                        ["% change from X to Y", "(Y − X) ÷ X × 100", "50 → 65 = 30% increase"],
                        ["X is Y% of what?", "X ÷ (Y ÷ 100)", "12 is 15% of 80"],
                        ["Add Y% to X", "X × (1 + Y ÷ 100)", "80 + 15% = 92"],
                        ["Subtract Y% from X", "X × (1 − Y ÷ 100)", "80 − 15% = 68"],
                    ]}
                />
                <p>
                    Working out a tip? Use the <Link className="text-brand underline" href="/tools/tip-calculator">Tip Calculator</Link>. For growth over time, try the <Link className="text-brand underline" href="/tools/compound-interest-calculator">Compound Interest Calculator</Link> or the <Link className="text-brand underline" href="/tools/stock-profit-calculator">Stock Profit Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
