import Link from "next/link";
import { calculateDebtPayoff } from "@workspace/financial-engines";
import { DebtPayoffCalculator } from "@/components/calculators/DebtPayoffCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/debt-payoff-calculator";
export const metadata = toolMetadata(path);

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const EXAMPLE = [
    { name: "Credit card", balance: 6500, apr: 24.9, minPayment: 195 },
    { name: "Store card", balance: 1200, apr: 29.9, minPayment: 40 },
    { name: "Car loan", balance: 9800, apr: 7.5, minPayment: 310 },
    { name: "Personal loan", balance: 3000, apr: 11, minPayment: 110 },
];

// Same four debts at different monthly budgets, computed by the calculator's engine.
const BUDGET_ROWS = [700, 900, 1200].map((budget) => {
    const s = calculateDebtPayoff(EXAMPLE, budget, "snowball");
    const a = calculateDebtPayoff(EXAMPLE, budget, "avalanche");
    return [usd(budget), `${s.months} months · ${usd(s.totalInterest)}`, `${a.months} months · ${usd(a.totalInterest)}`];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Debt Payoff Calculator"
            tool={<DebtPayoffCalculator />}
            faqHeading="Debt snowball vs avalanche FAQ"
            faqs={[
                {
                    question: "What is the debt snowball method?",
                    answer: "You pay the minimum on every debt and put all extra money toward the debt with the smallest balance. When it is paid off, its payment rolls into the next-smallest balance, like a snowball growing. Quick early wins help many people stay motivated.",
                },
                {
                    question: "What is the debt avalanche method?",
                    answer: "You pay the minimum on every debt and put all extra money toward the debt with the highest interest rate (APR), then roll that payment to the next-highest rate. It always costs the same or less interest than the snowball, and often gets you out of debt sooner.",
                },
                {
                    question: "Which is better, snowball or avalanche?",
                    answer: "The avalanche saves the most money. The snowball can be easier to stick with because you close accounts sooner. If your highest-rate debt is also small, both give the same order. Use the calculator to see how much the difference is for your debts; if it is small, pick the method you will follow.",
                },
                {
                    question: "How much extra should I pay each month?",
                    answer: "Any amount above your minimums shortens the payoff. In the example on this page, raising the total payment from $700 to $900 a month cuts 11 months off the payoff and saves more than $2,000 in interest.",
                },
                {
                    question: "Should I include my mortgage?",
                    answer: "Most people leave out a mortgage because it has a low rate and a long term, and focus on credit cards, personal loans, car loans and medical debt. You can still add it to see the full picture.",
                },
            ]}
        >
            <ContentBlock heading="Example: four debts, snowball vs avalanche">
                <p>
                    A credit card ($6,500 at 24.9%), a store card ($1,200 at 29.9%), a car loan ($9,800 at 7.5%) and a personal loan ($3,000 at 11%), with $655 of minimum payments.
                </p>
                <SimpleTable headers={["Monthly payment", "Snowball", "Avalanche"]} rows={BUDGET_ROWS} />
                <p>
                    Paying off one card? See the month-by-month schedule with the <Link className="text-brand underline" href="/tools/credit-card-payoff-calculator">Credit Card Payoff Calculator</Link>. Compare consolidating with the <Link className="text-brand underline" href="/tools/personal-loan-calculator">Personal Loan Calculator</Link>, and build a cushion with the <Link className="text-brand underline" href="/tools/emergency-fund-calculator">Emergency Fund Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
