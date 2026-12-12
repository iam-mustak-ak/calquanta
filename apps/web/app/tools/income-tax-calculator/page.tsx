import Link from "next/link";
import { INCOME_TAX_TABLES, type IncomeTaxFilingStatus, type TaxYear } from "@workspace/financial-engines";
import { IncomeTaxCalculator } from "@/components/calculators/IncomeTaxCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/income-tax-calculator";
export const metadata = toolMetadata(path);

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const STATUS_COLUMNS: { key: IncomeTaxFilingStatus; label: string }[] = [
    { key: "single", label: "Single" },
    { key: "married_filing_jointly", label: "Married filing jointly" },
    { key: "head_of_household", label: "Head of household" },
    { key: "married_filing_separately", label: "Married filing separately" },
];

/** Rows of "rate | taxable income range per status", built from the calculator's own tables. */
function bracketRows(year: TaxYear) {
    const tables = INCOME_TAX_TABLES[year].brackets;
    return tables.single.map((bracket, i) => [
        `${Math.round(bracket.rate * 100)}%`,
        ...STATUS_COLUMNS.map(({ key }) => {
            const b = tables[key][i]!;
            const from = i === 0 ? 0 : tables[key][i - 1]!.limit;
            return b.limit === Infinity ? `Over ${usd(from)}` : `${usd(from)} – ${usd(b.limit)}`;
        }),
    ]);
}

const deductionRows = STATUS_COLUMNS.map(({ key, label }) => [
    label,
    usd(INCOME_TAX_TABLES[2027].standardDeduction[key]),
    usd(INCOME_TAX_TABLES[2026].standardDeduction[key]),
]);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Income Tax Calculator"
            tool={<IncomeTaxCalculator />}
            faqHeading="Federal income tax FAQ"
            faqs={[
                {
                    question: "What are the 2027 federal tax brackets?",
                    answer: "The seven rates stay at 10%, 12%, 22%, 24%, 32%, 35% and 37%. For a single filer the 12% rate starts above $12,800 of taxable income, 22% above $52,025, 24% above $109,125, 32% above $208,325, 35% above $264,550 and 37% above $661,375. The IRS set these in Rev. Proc. 2026-35, about 3% higher than 2026.",
                },
                {
                    question: "What is the standard deduction for 2027?",
                    answer: "$16,600 for single filers and married filing separately, $33,200 for married filing jointly, and $24,925 for head of household. Filers who are 65 or older or blind add $2,100 each if unmarried, or $1,700 each if married.",
                },
                {
                    question: "What tax bracket am I in?",
                    answer: "Subtract your pre-tax deductions and your standard (or itemized) deduction from your income to get taxable income, then find that amount in the bracket table for your filing status. Only the dollars inside each bracket are taxed at that bracket's rate, so moving into a higher bracket never lowers your take-home pay.",
                },
                {
                    question: "What is the difference between marginal and effective tax rate?",
                    answer: "Your marginal rate is the rate on your last dollar of taxable income, which is your tax bracket. Your effective rate is your total income tax divided by your total income. A single filer earning $85,000 in 2027 is in the 22% bracket but pays an effective rate of about 11.3% ($9,590 of tax).",
                },
                {
                    question: "Which tax year should I choose?",
                    answer: "Choose 2026 to estimate the return you file between January and April 2027. Choose 2027 to plan paycheck withholding and estimated payments for income you earn during 2027, which you will report in 2028.",
                },
                {
                    question: "Does this include state tax and Social Security?",
                    answer: "No. It estimates federal income tax only. Use the take-home pay calculator to see FICA (Social Security and Medicare) and an estimated state tax deducted from your paycheck.",
                },
            ]}
        >
            <ContentBlock heading="2027 federal income tax brackets">
                <p>Taxable income ranges for tax year 2027 (returns filed in 2028), from IRS Rev. Proc. 2026-35.</p>
                <SimpleTable headers={["Rate", ...STATUS_COLUMNS.map((s) => s.label)]} rows={bracketRows(2027)} />
            </ContentBlock>
            <ContentBlock heading="2026 federal income tax brackets">
                <p>Use these for the return you file in early 2027.</p>
                <SimpleTable headers={["Rate", ...STATUS_COLUMNS.map((s) => s.label)]} rows={bracketRows(2026)} />
            </ContentBlock>
            <ContentBlock heading="Standard deduction 2027 vs 2026">
                <SimpleTable headers={["Filing status", "2027", "2026"]} rows={deductionRows} />
                <p>
                    Filers age 65 or older can also claim the $6,000 senior deduction for 2025 through 2028. It phases out by 6% of income above $75,000 ($150,000 for joint filers). The child tax credit is $2,300 per child under 17 in 2027 ($2,200 in 2026), and up to $1,800 of it is refundable.
                </p>
                <p>
                    Sources: <a className="text-brand underline" href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf">IRS Rev. Proc. 2026-35</a> and the <a className="text-brand underline" href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts">IRS 2027 inflation adjustment release</a>. See your paycheck after FICA and state tax with the <Link className="text-brand underline" href="/tools/salary-calculator">take-home pay calculator</Link>, or lower your taxable income with the <Link className="text-brand underline" href="/tools/401k-retirement-calculator">401(k) calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
