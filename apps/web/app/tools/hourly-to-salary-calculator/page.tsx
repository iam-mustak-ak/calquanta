import Link from "next/link";
import { HourlyToSalaryCalculator } from "@/components/calculators/HourlyToSalaryCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/hourly-to-salary-calculator";
export const metadata = toolMetadata(path);

const ROWS = [15, 20, 25, 30, 40, 50].map((rate) => [
    `$${rate}/hour`,
    `$${(rate * 2080).toLocaleString("en-US")}`,
    `$${Math.round((rate * 2080) / 12).toLocaleString("en-US")}`,
    `$${(rate * 80).toLocaleString("en-US")}`,
]);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Hourly to Salary Calculator"
            tool={<HourlyToSalaryCalculator />}
            faqs={[
                {
                    question: "How do I convert hourly pay to a salary?",
                    answer: "Multiply your hourly rate by hours per week and weeks per year. Full time is usually 40 hours × 52 weeks = 2,080 hours, so $25 an hour is $25 × 2,080 = $52,000 a year.",
                },
                {
                    question: "How do I convert a salary to an hourly rate?",
                    answer: "Divide the annual salary by the hours you work in a year. A $60,000 salary at 40 hours a week for 52 weeks is $60,000 ÷ 2,080 ≈ $28.85 an hour.",
                },
                {
                    question: "What is the difference between biweekly and semimonthly?",
                    answer: "Biweekly pay comes every two weeks, 26 paychecks a year. Semimonthly pay comes twice a month, usually on the 15th and last day, 24 paychecks a year. So a semimonthly check is slightly larger.",
                },
                {
                    question: "Should I count paid vacation?",
                    answer: "If your vacation and holidays are paid, keep 52 weeks. If you take unpaid time off, reduce weeks per year; for example, two unpaid weeks means 50 weeks.",
                },
            ]}
        >
            <ContentBlock heading="Hourly wage to salary table (40 hours, 52 weeks)">
                <SimpleTable headers={["Hourly wage", "Annual salary", "Monthly", "Biweekly"]} rows={ROWS} />
                <p>
                    See your take-home pay after federal and state taxes with the <Link className="text-brand underline" href="/tools/salary-calculator">Salary Calculator</Link>, and total a week of shifts with the <Link className="text-brand underline" href="/tools/hours-calculator">Hours Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
