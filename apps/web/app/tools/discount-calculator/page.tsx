import Link from "next/link";
import { discount } from "@/lib/pricing";
import { DiscountCalculator } from "@/components/calculators/DiscountCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/discount-calculator";
export const metadata = toolMetadata(path);

const money = (n: number) => `$${n.toFixed(2)}`;
const PRICES = [20, 50, 100, 200];
const ROWS = [10, 15, 20, 25, 30, 40, 50, 70].map((off) => [`${off}% off`, ...PRICES.map((p) => money(discount(p, off).finalPrice))]);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Discount Calculator"
            tool={<DiscountCalculator />}
            faqs={[
                {
                    question: "How do I calculate a discount?",
                    answer: "Multiply the price by the discount as a decimal to get the savings, then subtract it. For 25% off $80: savings = $80 × 0.25 = $20, so the sale price is $60. A quicker way is price × (1 − discount): $80 × 0.75 = $60.",
                },
                {
                    question: "How do I calculate 20% off?",
                    answer: "Multiply the price by 0.8. A $50 item at 20% off costs $50 × 0.8 = $40, and you save $10.",
                },
                {
                    question: "Is 20% off plus an extra 10% off the same as 30% off?",
                    answer: "No. The extra 10% applies to the already-reduced price, so it is 28% off in total. On $100: 20% off gives $80, then 10% off $80 gives $72, a $28 saving.",
                },
                {
                    question: "How do I find the original price from the sale price?",
                    answer: "Divide the sale price by (1 − discount). If an item costs $60 after 25% off, the original price was $60 ÷ 0.75 = $80.",
                },
                {
                    question: "Is sales tax charged on the original or the sale price?",
                    answer: "In most states, sales tax applies to the price you actually pay after store discounts. Manufacturer coupons can be treated differently in some states.",
                },
            ]}
        >
            <ContentBlock heading="Sale price chart">
                <SimpleTable headers={["Discount", ...PRICES.map((p) => `$${p} item`)]} rows={ROWS} />
                <p>
                    Add tax to the sale price with the <Link className="text-brand underline" href="/tools/sales-tax-calculator">Sales Tax Calculator</Link>, or work out any other percentage with the <Link className="text-brand underline" href="/tools/percentage-calculator">Percentage Calculator</Link>. Selling the item? Check your profit with the <Link className="text-brand underline" href="/tools/margin-calculator">Profit Margin Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
