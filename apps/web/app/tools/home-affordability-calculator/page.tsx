import Link from "next/link";
import { HomeAffordabilityCalculator } from "@/components/calculators/HomeAffordabilityCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/home-affordability-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Home Affordability Calculator"
            tool={<HomeAffordabilityCalculator />}
            faqs={[
                {
                    question: "What is the 28/36 rule?",
                    answer: "Many lenders want your housing costs (mortgage payment, property tax, insurance, HOA and PMI) to stay under 28% of your gross monthly income, and all debt payments combined under 36%. The lower of the two limits sets your maximum payment.",
                },
                {
                    question: "How much house can I afford on $100,000 a year?",
                    answer: "With $500 of monthly debts, $60,000 down, a 6.5% 30-year rate, 1.1% property tax and $1,800 a year insurance, the 28/36 rule allows about $2,333 a month for housing. That buys a home of roughly $338,000, including about $116 a month of PMI because the down payment is under 20%. Higher debts or rates lower that figure.",
                },
                {
                    question: "Do I need 20% down?",
                    answer: "No. Many conventional loans allow 3–5% down and FHA loans 3.5%, but under 20% down you usually pay private mortgage insurance (PMI). This calculator adds PMI automatically when your down payment is below 20%.",
                },
                {
                    question: "What counts as monthly debt?",
                    answer: "Minimum payments on car loans, student loans, credit cards, personal loans, child support and other installment debts. Everyday bills like utilities, phone and groceries are not included in debt-to-income ratios.",
                },
            ]}
        >
            <ContentBlock heading="How home affordability is calculated">
                <p>
                    The calculator finds the largest monthly housing payment allowed by your chosen debt-to-income rule. It then works backward to the highest home price whose full payment fits that budget: principal and interest, property tax, insurance, HOA dues, and PMI when you put down less than 20%.
                </p>
                <SimpleTable
                    headers={["Rule", "Housing cost limit", "Total debt limit", "Typical use"]}
                    rows={[
                        ["28/36", "28% of income", "36% of income", "Conventional, conservative budget"],
                        ["31/43", "31% of income", "43% of income", "FHA loan guidelines"],
                        ["36/45", "36% of income", "45% of income", "Stretch budget; strong credit"],
                    ]}
                />
                <p>
                    Found a price? Check the payment with the <Link className="text-brand underline" href="/tools/mortgage-calculator">Mortgage Calculator</Link>, see the payoff month by month in the <Link className="text-brand underline" href="/tools/amortization-schedule">Amortization Schedule</Link>, and keep a cushion with the <Link className="text-brand underline" href="/tools/emergency-fund-calculator">Emergency Fund Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
