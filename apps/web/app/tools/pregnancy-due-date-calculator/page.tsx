import Link from "next/link";
import { PregnancyDueDateCalculator } from "@/components/calculators/PregnancyDueDateCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/pregnancy-due-date-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Pregnancy Due Date Calculator"
            tool={<PregnancyDueDateCalculator />}
            faqs={[
                {
                    question: "How is a due date calculated?",
                    answer: "The standard method, Naegele's rule, adds 280 days (40 weeks) to the first day of your last menstrual period. This calculator shifts the date for cycles longer or shorter than 28 days. From a known conception date it adds 266 days, and from an IVF transfer it adds 263 days for a day-3 embryo or 261 days for a day-5 blastocyst.",
                },
                {
                    question: "Why are you already 2 weeks pregnant at conception?",
                    answer: "Pregnancy is dated from the first day of your last period, about two weeks before ovulation and conception. So at conception you are counted as about 2 weeks pregnant, even though the embryo is just forming.",
                },
                {
                    question: "How accurate is a due date?",
                    answer: "It is an estimate. Only around 4% of babies are born on their due date, and most arrive within two weeks either side. A first-trimester ultrasound is the most accurate way to date a pregnancy, and your provider may update your due date after it.",
                },
                {
                    question: "What if my periods are irregular?",
                    answer: "Date calculations from your last period are less reliable with irregular cycles. Use your conception date if you know it, and ask your provider about a dating ultrasound.",
                },
            ]}
        >
            <ContentBlock heading="How to use the due date calculator">
                <p>
                    Choose what you know: the first day of your last period, your conception date, or your IVF embryo transfer date. Enter the date, and for the last-period method, your average cycle length. The calculator shows your estimated due date, how many weeks and days pregnant you are today, your trimester and a timeline of key milestones.
                </p>
            </ContentBlock>
            <ContentBlock heading="Pregnancy trimesters by week">
                <SimpleTable
                    headers={["Stage", "Weeks", "What usually happens"]}
                    rows={[
                        ["First trimester", "0 – 13 weeks 6 days", "Organs form; first prenatal visit and dating scan"],
                        ["Second trimester", "14 – 27 weeks 6 days", "Anatomy scan around 18–22 weeks; movement felt"],
                        ["Third trimester", "28 weeks – birth", "Rapid growth; birth planning"],
                        ["Early term", "37 – 38 weeks 6 days", "Baby is considered early term"],
                        ["Full term", "39 – 40 weeks 6 days", "Ideal time for birth"],
                        ["Late term", "41 – 41 weeks 6 days", "Provider will monitor closely"],
                    ]}
                />
                <p>
                    Term definitions follow the{" "}
                    <a className="text-brand underline" href="https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2013/11/definition-of-term-pregnancy">American College of Obstetricians and Gynecologists</a>. This tool is for information only and does not replace medical advice.
                </p>
                <p>
                    Trying to conceive? Use the <Link className="text-brand underline" href="/tools/ovulation-calculator">Ovulation Calculator</Link> to find your fertile window, or count down with the <Link className="text-brand underline" href="/tools/days-until-calculator">Days Until Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
