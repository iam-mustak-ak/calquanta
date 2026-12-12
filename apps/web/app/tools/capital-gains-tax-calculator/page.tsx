import Link from "next/link";
import { CAPITAL_GAINS_THRESHOLDS, type IncomeTaxFilingStatus, type TaxYear } from "@workspace/financial-engines";
import { CapitalGainsTaxCalculator } from "@/components/calculators/CapitalGainsTaxCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/capital-gains-tax-calculator";
export const metadata = toolMetadata(path);

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const STATUSES: { key: IncomeTaxFilingStatus; label: string }[] = [
    { key: "single", label: "Single" },
    { key: "married_filing_jointly", label: "Married filing jointly" },
    { key: "head_of_household", label: "Head of household" },
    { key: "married_filing_separately", label: "Married filing separately" },
];

/** Taxable-income ranges for each long-term rate, from the calculator's own IRS tables. */
function rateRows(year: TaxYear) {
    return STATUSES.map(({ key, label }) => {
        const t = CAPITAL_GAINS_THRESHOLDS[year][key];
        return [label, `${usd(0)} – ${usd(t.zeroMax)}`, `${usd(t.zeroMax)} – ${usd(t.fifteenMax)}`, `Over ${usd(t.fifteenMax)}`];
    });
}

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Capital Gains Tax Calculator"
            tool={<CapitalGainsTaxCalculator />}
            faqHeading="Capital gains tax FAQ"
            faqs={[
                {
                    question: "How much is capital gains tax?",
                    answer: "Long-term gains on assets held more than a year are taxed at 0%, 15% or 20%, depending on your total taxable income. Short-term gains on assets held a year or less are taxed at your ordinary income tax rate, from 10% to 37%. Higher earners may also owe the 3.8% net investment income tax, and most states tax gains as regular income.",
                },
                {
                    question: "How is capital gains tax calculated?",
                    answer: "Your gain is the sale price minus selling costs minus your cost basis. Long-term gains are stacked on top of your other taxable income, and each slice is taxed at the rate for the range it falls in. A single filer in 2026 with $50,000 of other taxable income and a $20,000 long-term gain pays 0% on nothing and 15% on the full $20,000, which is $3,000.",
                },
                {
                    question: "Who pays 0% capital gains tax?",
                    answer: "In 2026, long-term gains are taxed at 0% while your total taxable income, including the gain, stays at or below $49,450 for single filers, $98,900 for married couples filing jointly, or $66,200 for heads of household. Taxable income is after the standard deduction, so a married couple's total income can be about $131,000 with all of it in the 0% range.",
                },
                {
                    question: "Do I pay capital gains tax when I sell my house?",
                    answer: "If you owned and lived in the home as your main residence for at least 2 of the 5 years before the sale, you can exclude up to $250,000 of gain, or $500,000 if married filing jointly. Only the gain above that is taxable. A loss on your personal home is not deductible.",
                },
                {
                    question: "How do capital losses reduce my taxes?",
                    answer: "Losses first offset capital gains in the same year. If losses exceed gains, you can deduct up to $3,000 ($1,500 if married filing separately) from other income, and carry the rest forward to future years with no time limit.",
                },
                {
                    question: "What is the net investment income tax?",
                    answer: "It is an extra 3.8% tax on investment income, including capital gains, when your modified AGI is over $200,000 for single filers, $250,000 for joint filers or $125,000 if married filing separately. It applies to the smaller of your investment income or the amount over the threshold. These thresholds are not adjusted for inflation.",
                },
            ]}
        >
            <ContentBlock heading="2026 long-term capital gains tax rates">
                <p>Taxable income ranges, including the gain, for returns filed in 2027. Source: IRS Rev. Proc. 2025-32.</p>
                <SimpleTable headers={["Filing status", "0% rate", "15% rate", "20% rate"]} rows={rateRows(2026)} />
            </ContentBlock>
            <ContentBlock heading="2027 long-term capital gains tax rates">
                <p>For sales in 2027, reported in 2028. Source: IRS Rev. Proc. 2026-35.</p>
                <SimpleTable headers={["Filing status", "0% rate", "15% rate", "20% rate"]} rows={rateRows(2027)} />
            </ContentBlock>
            <ContentBlock heading="Short-term vs long-term capital gains">
                <SimpleTable
                    headers={["", "Short-term", "Long-term"]}
                    rows={[
                        ["Holding period", "1 year or less", "More than 1 year"],
                        ["Federal rate", "Ordinary income rates, 10%–37%", "0%, 15% or 20%"],
                        ["Net investment income tax", "3.8% above the income threshold", "3.8% above the income threshold"],
                    ]}
                />
                <p>
                    Find your ordinary tax bracket with the <Link className="text-brand underline" href="/tools/income-tax-calculator">Income Tax Calculator</Link>, work out the return on a trade with the <Link className="text-brand underline" href="/tools/stock-profit-calculator">Stock Profit Calculator</Link>, or see how much a home sale could fund with the <Link className="text-brand underline" href="/tools/home-affordability-calculator">Home Affordability Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
