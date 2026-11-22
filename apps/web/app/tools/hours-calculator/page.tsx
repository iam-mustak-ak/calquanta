import Link from "next/link";
import { HoursCalculator } from "@/components/calculators/HoursCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/hours-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Hours Calculator"
            tool={<HoursCalculator />}
            faqs={[
                {
                    question: "How do I calculate hours worked?",
                    answer: "Subtract the start time from the end time, then subtract unpaid breaks. For example, 9:00 AM to 5:30 PM is 8 hours 30 minutes; minus a 30-minute lunch gives 8 hours. Add each day together for your weekly total.",
                },
                {
                    question: "How do I convert minutes to decimal hours?",
                    answer: "Divide the minutes by 60. 15 minutes is 0.25 hours, 30 minutes is 0.5 hours and 45 minutes is 0.75 hours. So 7 hours 45 minutes is 7.75 hours. Payroll systems usually use decimal hours.",
                },
                {
                    question: "When does overtime start?",
                    answer: "Under the US Fair Labor Standards Act, non-exempt employees earn at least 1.5 times their regular rate for hours over 40 in a workweek. Some states, such as California, also require daily overtime. Adjust the threshold and multiplier to match your rules.",
                },
                {
                    question: "How are overnight shifts handled?",
                    answer: "If the end time is earlier than the start time, the calculator assumes the shift ends the next day. For example, 10:00 PM to 6:00 AM counts as 8 hours.",
                },
            ]}
        >
            <ContentBlock heading="How to use the hours calculator">
                <p>
                    Tick each day you worked, then enter your start time, end time and unpaid break in minutes. The calculator totals your hours in both decimal format (for payroll) and hours:minutes. Add your hourly rate to see regular pay, overtime pay and gross pay for the week.
                </p>
            </ContentBlock>
            <ContentBlock heading="Minutes to decimal hours">
                <SimpleTable
                    headers={["Minutes", "Decimal hours", "Minutes", "Decimal hours"]}
                    rows={[
                        ["5", "0.08", "35", "0.58"],
                        ["10", "0.17", "40", "0.67"],
                        ["15", "0.25", "45", "0.75"],
                        ["20", "0.33", "50", "0.83"],
                        ["25", "0.42", "55", "0.92"],
                        ["30", "0.50", "60", "1.00"],
                    ]}
                />
                <p>
                    Overtime rules are from the{" "}
                    <a className="text-brand underline" href="https://www.dol.gov/agencies/whd/overtime">US Department of Labor</a>. Turn hours into a yearly figure with the <Link className="text-brand underline" href="/tools/hourly-to-salary-calculator">Hourly to Salary Calculator</Link>, or estimate take-home pay with the <Link className="text-brand underline" href="/tools/salary-calculator">Salary Calculator</Link>. To add or subtract clock times, use the <Link className="text-brand underline" href="/tools/time-calculator">Time Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
