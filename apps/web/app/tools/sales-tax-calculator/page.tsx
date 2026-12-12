import Link from "next/link";
import { STATE_SALES_TAX } from "@/lib/pricing";
import { SalesTaxCalculator } from "@/components/calculators/SalesTaxCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/sales-tax-calculator";
export const metadata = toolMetadata(path);

const pct = (n: number) => `${n.toLocaleString("en-US", { maximumFractionDigits: 3 })}%`;
const ROWS = STATE_SALES_TAX.map((s) => [s.name, pct(s.state), pct(s.avgLocal), pct(Math.round((s.state + s.avgLocal) * 1000) / 1000)]);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Sales Tax Calculator"
            tool={<SalesTaxCalculator />}
            faqs={[
                {
                    question: "How do I calculate sales tax?",
                    answer: "Multiply the price by the tax rate as a decimal, then add it to the price. For a $100 item at 8.25%: tax = $100 × 0.0825 = $8.25, total = $108.25. Or multiply the price by (1 + rate): $100 × 1.0825 = $108.25.",
                },
                {
                    question: "How do I calculate the price before tax?",
                    answer: "Divide the total by (1 + tax rate). If you paid $108.25 at 8.25%, the price before tax was $108.25 ÷ 1.0825 = $100. Subtracting 8.25% from the total does not work, because the tax was calculated on the lower pre-tax price.",
                },
                {
                    question: "Which states have no sales tax?",
                    answer: "Alaska, Delaware, Montana, New Hampshire and Oregon have no statewide sales tax. Alaska allows local sales taxes, which average about 1.82%.",
                },
                {
                    question: "Which state has the highest sales tax?",
                    answer: "California has the highest statewide rate at 7.25%. Including average local taxes, Louisiana has the highest combined rate at about 10.13%, followed by Tennessee, Washington, Arkansas and Alabama.",
                },
                {
                    question: "Why is my receipt's rate different from the table?",
                    answer: "Cities, counties and special districts add their own taxes, so the rate can change from one town to the next. The table shows the population-weighted average local rate. Use the custom rate option with the exact rate from your receipt or your state's tax agency.",
                },
            ]}
        >
            <ContentBlock heading="Sales tax rates by state (2026)">
                <p>State rates and average local rates as of July 1, 2026, from the Tax Foundation. California, Utah and Virginia state rates include their mandatory statewide local add-ons.</p>
                <SimpleTable headers={["State", "State rate", "Avg. local rate", "Combined"]} rows={ROWS} />
                <p>
                    Working out a sale price? Use the <Link className="text-brand underline" href="/tools/discount-calculator">Discount Calculator</Link>. Pricing products for resale? Use the <Link className="text-brand underline" href="/tools/margin-calculator">Profit Margin Calculator</Link>. Source: <a className="text-brand underline" href="https://taxfoundation.org/data/all/state/2026-sales-tax-rates-midyear/">Tax Foundation, State and Local Sales Tax Rates, Midyear 2026</a>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
