import Link from "next/link";
import { calculateCd } from "@workspace/financial-engines";
import { CdCalculator } from "@/components/calculators/CdCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/cd-calculator";
export const metadata = toolMetadata(path);

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const TERMS = [6, 12, 24, 36, 60];
// Interest on $10,000 by APY and term, computed with the calculator's own engine.
const ROWS = [3, 3.5, 4, 4.5, 5].map((apy) => [
    `${apy}% APY`,
    ...TERMS.map((m) => usd(calculateCd({ deposit: 10000, rate: apy, termMonths: m }).interest)),
]);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="CD Calculator"
            tool={<CdCalculator />}
            faqHeading="CD calculator FAQ"
            faqs={[
                {
                    question: "How is CD interest calculated?",
                    answer: "Most banks quote an annual percentage yield (APY), which already includes compounding. The balance at maturity is deposit × (1 + APY)^(years). $10,000 in a 12-month CD at 4.5% APY grows to $10,450, earning $450.",
                },
                {
                    question: "What is the difference between APY and interest rate?",
                    answer: "The interest rate (APR) is the rate before compounding. APY includes the effect of interest earning interest. With daily compounding, a 4.40% rate is about a 4.50% APY. Compare CDs by APY.",
                },
                {
                    question: "Is CD interest taxable?",
                    answer: "Yes. CD interest is taxed as ordinary income at your federal and state rates in the year it is credited to the account, even if the CD has not matured. The bank sends Form 1099-INT. CDs held in an IRA are tax-deferred or tax-free instead.",
                },
                {
                    question: "What happens if I withdraw early?",
                    answer: "Most CDs charge an early withdrawal penalty, often 3 to 12 months of interest depending on the term. A no-penalty CD lets you withdraw early but usually pays a lower APY.",
                },
                {
                    question: "Is a CD better than a high-yield savings account?",
                    answer: "A CD locks in its rate for the term, which protects you if rates fall, but ties up your money. A high-yield savings account keeps your money available, but its rate can change at any time. Many savers keep an emergency fund in savings and put money they won't need for a set period into CDs.",
                },
            ]}
        >
            <ContentBlock heading="Interest earned on $10,000 by APY and term">
                <SimpleTable headers={["APY", ...TERMS.map((m) => (m < 12 ? `${m} months` : `${m / 12} yr`))]} rows={ROWS} />
                <p>
                    See long-term growth with regular deposits in the <Link className="text-brand underline" href="/tools/compound-interest-calculator">Compound Interest Calculator</Link>, check how much your savings lose to rising prices with the <Link className="text-brand underline" href="/tools/inflation-calculator">Inflation Calculator</Link>, or size your safety cushion with the <Link className="text-brand underline" href="/tools/emergency-fund-calculator">Emergency Fund Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
