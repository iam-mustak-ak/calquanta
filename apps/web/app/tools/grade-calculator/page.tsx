import Link from "next/link";
import { LETTER_SCALE } from "@/lib/grades";
import { GradeCalculator } from "@/components/calculators/GradeCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/grade-calculator";
export const metadata = toolMetadata(path);

const ROWS = LETTER_SCALE.map((l, i) => {
    const upper = i === 0 ? "100" : `${LETTER_SCALE[i - 1]!.min - 1}.99`;
    const range = Number.isFinite(l.min) ? `${l.min}–${upper}%` : `Below ${LETTER_SCALE[i - 1]!.min}%`;
    return [l.letter, range, l.gpa.toFixed(1)];
});

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Grade Calculator"
            tool={<GradeCalculator />}
            faqs={[
                {
                    question: "How do I calculate my weighted grade?",
                    answer: "Multiply each category's grade by its weight, add the results, and divide by the total weight. With homework 90% (20%), quizzes 80% (30%) and exams 70% (50%): (90 × 20 + 80 × 30 + 70 × 50) ÷ 100 = 77%.",
                },
                {
                    question: "What if not all categories are graded yet?",
                    answer: "Divide by the weight graded so far instead of 100. If you have 92% on homework worth 20% and 84% on a midterm worth 30%, your current grade is (92 × 20 + 84 × 30) ÷ 50 = 87.2%.",
                },
                {
                    question: "How do I calculate a grade from points?",
                    answer: "Add up the points you earned and divide by the total points possible, then multiply by 100. 45/50 plus 80/100 is 125 out of 150, or 83.3%.",
                },
                {
                    question: "What letter grade is an 89.5?",
                    answer: "On the common scale used here, 89.5% is a B+ because an A− starts at 90%. Many teachers round 89.5 up to 90, so check your syllabus for rounding rules.",
                },
                {
                    question: "What do I need on the final to get an A?",
                    answer: "Use the Final Grade Calculator: enter your current grade, the final's weight and the grade you want, and it shows the score you need on the final.",
                },
            ]}
        >
            <ContentBlock heading="Letter grade and GPA scale">
                <SimpleTable headers={["Letter", "Percent", "GPA points"]} rows={ROWS} />
                <p>
                    Find the score you need on your last exam with the <Link className="text-brand underline" href="/tools/final-grade-calculator">Final Grade Calculator</Link>, then turn your letter grades into a GPA with the <Link className="text-brand underline" href="/tools/gpa-calculator">GPA Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
