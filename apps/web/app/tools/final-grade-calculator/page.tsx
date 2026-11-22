import Link from "next/link";
import { FinalGradeCalculator } from "@/components/calculators/FinalGradeCalculator";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/final-grade-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Final Grade Calculator"
            tool={<FinalGradeCalculator />}
            faqs={[
                {
                    question: "How do I calculate what I need on my final?",
                    answer: "Use: required score = (target grade − current grade × (1 − final weight)) ÷ final weight, with the weight as a decimal. With an 85% current grade, a 90% target and a final worth 25%: (90 − 85 × 0.75) ÷ 0.25 = 105%.",
                },
                {
                    question: "What if I need more than 100%?",
                    answer: "Then the target is not reachable with the final alone. Check whether extra credit, dropped scores or curving apply, or set a slightly lower target to see what is still possible.",
                },
                {
                    question: "Where do I find my final exam weight?",
                    answer: "Look in the course syllabus or grading policy. Finals are commonly worth 15–40% of the course grade. If your class uses points instead of percentages, divide the final's points by the course's total points.",
                },
                {
                    question: "Does this work for weighted categories?",
                    answer: "Yes, as long as your current grade already reflects the weighted categories completed so far. Most online gradebooks show this weighted percentage.",
                },
            ]}
        >
            <ContentBlock heading="Worked example">
                <p>
                    Your current grade is 78%, the final is worth 30%, and you want a B (80%). You need (80 − 78 × 0.70) ÷ 0.30 = 84.7% on the final. For a C (70%), you need (70 − 54.6) ÷ 0.30 = 51.3%.
                </p>
                <p>
                    Track your whole semester with the <Link className="text-brand underline" href="/tools/gpa-calculator">GPA Calculator</Link>, check essay length with the <Link className="text-brand underline" href="/tools/word-counter">Word Counter</Link>, and count down to exam day with the <Link className="text-brand underline" href="/tools/days-until-calculator">Days Until Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
