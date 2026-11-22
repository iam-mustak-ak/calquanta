import Link from "next/link";
import { DaysUntilCalculator } from "@/components/calculators/DaysUntilCalculator";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/days-until-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Days Until Calculator"
            tool={<DaysUntilCalculator />}
            faqs={[
                {
                    question: "How are the days until a date counted?",
                    answer: "The calculator subtracts today's date from the target date. Today is not counted, and the target day is not counted unless you turn on Include the target day. For example, from December 24 there is 1 day until Christmas.",
                },
                {
                    question: "Which time zone does the countdown use?",
                    answer: "Your device's local time. The live timer counts down to midnight at the start of the target date where you are.",
                },
                {
                    question: "Can I count days since a past date?",
                    answer: "Yes. Enter a date in the past and the calculator shows how many days, weeks and months have passed since it.",
                },
                {
                    question: "How is the date of Easter or Thanksgiving found?",
                    answer: "Easter uses the standard Gregorian calculation for Western Easter Sunday. US Thanksgiving is the fourth Thursday of November, Mother's Day is the second Sunday of May, and Father's Day is the third Sunday of June.",
                },
            ]}
        >
            <ContentBlock heading="How to count down to any date">
                <p>
                    Pick a popular holiday or enter any date: a birthday, wedding, vacation, exam or project deadline. The calculator shows the days remaining, a live countdown in days, hours, minutes and seconds, the same span in weeks and in months, and how many weekdays are left before the date.
                </p>
                <p>
                    Need working days with holidays excluded? Use the <Link className="text-brand underline" href="/tools/business-days-calculator">Business Days Calculator</Link>. To add or subtract days from a date, use the <Link className="text-brand underline" href="/tools/date-calculator">Date Calculator</Link>, and to measure between any two dates, use <Link className="text-brand underline" href="/tools/date-duration-calculator">Days Between Dates</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
