import Link from "next/link";
import { format12, format24 } from "@/lib/grades";
import { MilitaryTimeConverter } from "@/components/calculators/MilitaryTimeConverter";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/military-time-converter";
export const metadata = toolMetadata(path);

// Full-hour chart: 12-hour time next to military time, AM hours and PM hours side by side.
const ROWS = Array.from({ length: 12 }, (_, h) => {
    const am = { hours: h, minutes: 0 };
    const pm = { hours: h + 12, minutes: 0 };
    return [format12(am), format24(am), format12(pm), format24(pm)];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Military Time Converter"
            tool={<MilitaryTimeConverter />}
            faqs={[
                {
                    question: "How do I convert military time to standard time?",
                    answer: "For hours 0100 to 1259, drop the leading zero and add AM (or PM for 1200–1259). For 1300 to 2359, subtract 12 from the hour and add PM. 1730 is 5:30 PM, 2145 is 9:45 PM, and 0000 is 12:00 AM (midnight).",
                },
                {
                    question: "How do I convert standard time to military time?",
                    answer: "For AM times, write the hour with a leading zero (7:30 AM = 0730); 12 AM becomes 00. For PM times, add 12 to the hour (5:30 PM = 1730); 12 PM stays 12. Remove the colon.",
                },
                {
                    question: "What is midnight in military time?",
                    answer: "Midnight is 0000 (\"zero hundred hours\") at the start of a day. Some schedules write 2400 for midnight at the end of a day; it means the same moment.",
                },
                {
                    question: "How do you say military time?",
                    answer: "Say the four digits as two pairs, followed by \"hours\": 0730 is \"zero seven thirty hours\" and 1945 is \"nineteen forty-five hours\". Whole hours use \"hundred\": 1700 is \"seventeen hundred hours\".",
                },
                {
                    question: "Is military time the same as 24-hour time?",
                    answer: "Yes. Military time is the 24-hour clock written without a colon (1730 instead of 17:30). Hospitals, airlines, the armed forces and most countries outside the US use the 24-hour clock.",
                },
            ]}
        >
            <ContentBlock heading="Military time chart">
                <SimpleTable headers={["Standard (AM)", "Military", "Standard (PM)", "Military"]} rows={ROWS} />
                <p>
                    Add or subtract hours and minutes with the <Link className="text-brand underline" href="/tools/time-calculator">Time Calculator</Link>, or convert a Unix timestamp with the <Link className="text-brand underline" href="/tools/unix-timestamp-converter">Unix Timestamp Converter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
