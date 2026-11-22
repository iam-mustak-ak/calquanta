import Link from "next/link";
import { PersonalLoanCalculator } from "@/components/calculators/PersonalLoanCalculator";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/personal-loan-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Personal Loan Calculator"
            tool={<PersonalLoanCalculator />}
            faqs={[
                {
                    question: "How is a personal loan payment calculated?",
                    answer: "Personal loans are usually fixed-rate installment loans. The monthly payment is P × r ÷ (1 − (1 + r)^−n), where P is the amount borrowed, r is the annual rate ÷ 12 and n is the number of months.",
                },
                {
                    question: "What is the difference between interest rate and APR?",
                    answer: "The interest rate sets your payment. APR also counts fees such as an origination fee, so it shows the true yearly cost. With a fee deducted from the proceeds, you repay the full loan but receive less cash, so the APR is higher than the rate.",
                },
                {
                    question: "Is a shorter or longer loan term better?",
                    answer: "A shorter term has higher monthly payments but much less total interest. A longer term lowers the payment but costs more overall. Compare both in the calculator before you choose.",
                },
                {
                    question: "Can I pay off a personal loan early?",
                    answer: "Most lenders allow early payoff without a penalty, which saves the remaining interest. Check your loan agreement for prepayment fees first.",
                },
            ]}
        >
            <ContentBlock heading="Example: $15,000 over 5 years">
                <p>
                    At 12% interest for 60 months, the payment is about $333.67 a month, and you pay about $5,020 in total interest. With a 3% origination fee ($450) taken from the proceeds, you receive $14,550, and the APR rises to about 13.35%.
                </p>
                <p>
                    Paying down cards instead? Use the <Link className="text-brand underline" href="/tools/credit-card-payoff-calculator">Credit Card Payoff Calculator</Link>. For a vehicle, try the <Link className="text-brand underline" href="/tools/auto-loan-estimator">Auto Loan Estimator</Link>, and see every payment in the <Link className="text-brand underline" href="/tools/amortization-schedule">Amortization Schedule</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
