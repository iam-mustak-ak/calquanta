import Link from "next/link";
import { StandardDeviationCalculator } from "@/components/calculators/StandardDeviationCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/standard-deviation-calculator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Standard Deviation Calculator"
            tool={<StandardDeviationCalculator />}
            faqs={[
                {
                    question: "How do I calculate standard deviation?",
                    answer: "Find the mean, subtract it from each value and square the result, add up the squares, divide by n − 1 for a sample (or N for a population) to get the variance, then take the square root. For 2, 4, 4, 4, 5, 5, 7, 9 the mean is 5, the squared deviations add to 32, and the population standard deviation is √(32 ÷ 8) = 2.",
                },
                {
                    question: "Should I use sample or population standard deviation?",
                    answer: "Use the population formula (divide by N) only when your data includes every member of the group you care about, such as the test scores of every student in one class. Use the sample formula (divide by n − 1) when your data is a sample used to estimate a larger group, which is the usual case in research and surveys.",
                },
                {
                    question: "Why divide by n − 1 for a sample?",
                    answer: "A sample's values sit closer to their own mean than to the true population mean, so dividing by n would underestimate the spread. Dividing by n − 1 (Bessel's correction) removes that bias in the variance.",
                },
                {
                    question: "What does a standard deviation tell you?",
                    answer: "It measures how spread out values are around the mean, in the same units as the data. For roughly bell-shaped data, about 68% of values fall within 1 standard deviation of the mean, 95% within 2 and 99.7% within 3.",
                },
                {
                    question: "What is the difference between variance and standard deviation?",
                    answer: "Variance is the average squared deviation from the mean; standard deviation is its square root. Standard deviation is easier to interpret because it uses the same units as your data.",
                },
            ]}
        >
            <ContentBlock heading="Standard deviation formulas">
                <SimpleTable
                    headers={["", "Population", "Sample"]}
                    rows={[
                        ["Symbol", "σ (sigma)", "s"],
                        ["Mean", "μ = Σx ÷ N", "x̄ = Σx ÷ n"],
                        ["Variance", "σ² = Σ(x − μ)² ÷ N", "s² = Σ(x − x̄)² ÷ (n − 1)"],
                        ["Standard deviation", "σ = √σ²", "s = √s²"],
                        ["Excel / Sheets", "STDEV.P", "STDEV.S"],
                    ]}
                />
                <p>
                    Work out a grade point average with the <Link className="text-brand underline" href="/tools/gpa-calculator">GPA Calculator</Link> or find percent changes with the <Link className="text-brand underline" href="/tools/percentage-calculator">Percentage Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
