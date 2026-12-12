import Link from "next/link";
import { formatFraction, fractionOp, parseFraction } from "@/lib/math-tools";
import { FractionCalculator } from "@/components/calculators/FractionCalculator";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/fraction-calculator";
export const metadata = toolMetadata(path);

// Common fraction-to-decimal conversions, computed with the calculator's parser.
const FRACTIONS = ["1/2", "1/3", "2/3", "1/4", "3/4", "1/5", "1/8", "3/8", "5/8", "7/8", "1/16", "1/10"];
const ROWS = FRACTIONS.map((s) => {
    const f = parseFraction(s)!;
    const dec = f.n / f.d;
    return [s, dec.toLocaleString("en-US", { maximumFractionDigits: 4 }), `${(dec * 100).toLocaleString("en-US", { maximumFractionDigits: 2 })}%`];
});
const EX = fractionOp({ n: 1, d: 2 }, "+", { n: 1, d: 3 })!;

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Fraction Calculator"
            tool={<FractionCalculator />}
            faqs={[
                {
                    question: "How do you add fractions with different denominators?",
                    answer: `Find the least common denominator (LCD), rewrite each fraction with it, then add the numerators. For 1/2 + 1/3, the LCD is 6, so 3/6 + 2/6 = ${formatFraction(EX.result)}.`,
                },
                {
                    question: "How do you multiply fractions?",
                    answer: "Multiply the numerators together and the denominators together, then simplify. 2/3 × 9/4 = 18/12, which simplifies to 3/2 or 1 1/2.",
                },
                {
                    question: "How do you divide fractions?",
                    answer: "Multiply the first fraction by the reciprocal of the second (flip it upside down). 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2.",
                },
                {
                    question: "How do I simplify a fraction?",
                    answer: "Divide the numerator and denominator by their greatest common divisor (GCD). For 18/24 the GCD is 6, so it simplifies to 3/4.",
                },
                {
                    question: "How do I convert a mixed number to an improper fraction?",
                    answer: "Multiply the whole number by the denominator and add the numerator; keep the denominator. 2 3/8 = (2 × 8 + 3)/8 = 19/8.",
                },
            ]}
        >
            <ContentBlock heading="Fraction to decimal and percent chart">
                <SimpleTable headers={["Fraction", "Decimal", "Percent"]} rows={ROWS} />
                <p>
                    Need percentages? Use the <Link className="text-brand underline" href="/tools/percentage-calculator">Percentage Calculator</Link>. Converting measurements such as 3/8 inch to millimetres? Try the <Link className="text-brand underline" href="/tools/unit-converter">Unit Converter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
