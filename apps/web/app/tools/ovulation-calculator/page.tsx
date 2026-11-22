import Link from "next/link";
import { OvulationCalculator } from "@/components/calculators/OvulationCalculator";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/ovulation-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Ovulation Calculator"
            tool={<OvulationCalculator />}
            faqs={[
                {
                    question: "How do I calculate when I ovulate?",
                    answer: "Ovulation usually happens about 14 days before your next period starts, not 14 days after your last one. With a 28-day cycle that is around day 14. With a 32-day cycle it is around day 18.",
                },
                {
                    question: "How long is the fertile window?",
                    answer: "About six days: the five days before ovulation and ovulation day itself. Sperm can survive up to five days, while an egg lives for 12–24 hours after release. The two or three days before ovulation give the highest chance of pregnancy.",
                },
                {
                    question: "What is the luteal phase?",
                    answer: "The luteal phase is the time from ovulation to your next period. It is usually 12–14 days and fairly stable for each person. If you track ovulation with tests or temperature, enter your own luteal length for a closer estimate.",
                },
                {
                    question: "Can I use this as birth control?",
                    answer: "No. Calendar estimates cannot predict ovulation reliably enough to prevent pregnancy, especially with irregular cycles.",
                },
            ]}
        >
            <ContentBlock heading="How the ovulation calculator works">
                <p>
                    Enter the first day of your last period and your usual cycle length. The calculator estimates ovulation by counting back your luteal phase, 14 days by default, from your next expected period. Your fertile window is the five days before ovulation plus ovulation day. It also shows when to take a pregnancy test and what your due date would be if you conceive.
                </p>
                <p>
                    For better accuracy, combine the calendar with ovulation predictor kits (LH tests), basal body temperature or cervical mucus tracking. See the{" "}
                    <a className="text-brand underline" href="https://www.acog.org/womens-health/faqs/fertility-awareness-based-methods-of-family-planning">ACOG guide to fertility awareness</a>.
                </p>
                <p>
                    Already pregnant? Use the <Link className="text-brand underline" href="/tools/pregnancy-due-date-calculator">Pregnancy Due Date Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
