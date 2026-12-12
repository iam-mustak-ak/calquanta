import Link from "next/link";
import { margin } from "@/lib/pricing";
import { MarginCalculator } from "@/components/calculators/MarginCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/margin-calculator";
export const metadata = toolMetadata(path);

// Markup needed for each target margin, computed with the calculator's own function.
const ROWS = [10, 20, 25, 30, 40, 50, 60, 75].map((m) => {
    const r = margin(100, { marginPct: m })!;
    return [`${m}%`, `${r.markupPct}%`, `$${r.price.toFixed(2)}`];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Profit Margin Calculator"
            tool={<MarginCalculator />}
            faqHeading="Margin and markup FAQ"
            faqs={[
                {
                    question: "How do I calculate profit margin?",
                    answer: "Profit margin = (selling price − cost) ÷ selling price × 100. An item that costs $60 and sells for $100 has a $40 profit and a 40% margin.",
                },
                {
                    question: "What is the difference between margin and markup?",
                    answer: "Both use the same profit but divide by different numbers. Margin divides profit by the selling price; markup divides it by the cost. The $60 item sold for $100 has a 40% margin but a 66.67% markup. Margin can never reach 100%, while markup has no upper limit.",
                },
                {
                    question: "How do I price a product for a target margin?",
                    answer: "Price = cost ÷ (1 − target margin). For a 40% margin on a $60 cost: $60 ÷ 0.60 = $100. A common mistake is adding 40% to the cost ($84), which only gives a 28.6% margin.",
                },
                {
                    question: "How do I convert markup to margin?",
                    answer: "Margin = markup ÷ (1 + markup), and markup = margin ÷ (1 − margin), using decimals. A 50% markup is a 33.3% margin, and a 50% margin needs a 100% markup.",
                },
                {
                    question: "What is a good profit margin?",
                    answer: "It depends on the industry. Grocery stores often run gross margins around 25–30%, while software and many online products exceed 70%. Compare against businesses like yours, and remember that gross margin is before rent, wages and other operating costs.",
                },
            ]}
        >
            <ContentBlock heading="Margin to markup conversion table">
                <p>The markup and price needed to reach each gross margin on a $100 cost.</p>
                <SimpleTable headers={["Target margin", "Markup needed", "Price for $100 cost"]} rows={ROWS} />
                <p>
                    Add tax to your prices with the <Link className="text-brand underline" href="/tools/sales-tax-calculator">Sales Tax Calculator</Link>, plan a sale with the <Link className="text-brand underline" href="/tools/discount-calculator">Discount Calculator</Link>, or work out any percentage change with the <Link className="text-brand underline" href="/tools/percentage-calculator">Percentage Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
