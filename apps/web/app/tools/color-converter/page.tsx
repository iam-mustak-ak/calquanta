import Link from "next/link";
import { ColorConverter } from "@/components/calculators/ColorConverter";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/color-converter";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Color Converter"
            tool={<ColorConverter />}
            faqs={[
                {
                    question: "How do I convert HEX to RGB?",
                    answer: "Split the six-digit hex code into three pairs and convert each from base 16 to base 10. For #2563EB: 25 = 37, 63 = 99 and EB = 235, so the color is rgb(37, 99, 235).",
                },
                {
                    question: "What is the difference between HSL and HSV?",
                    answer: "Both describe hue (0–360°) and saturation, but HSL uses lightness, where 50% is the pure color and 100% is white. HSV (or HSB) uses value or brightness, where 100% is the pure color at full brightness. CSS supports HSL; design apps often show HSV.",
                },
                {
                    question: "Is the CMYK value print-accurate?",
                    answer: "It is a simple mathematical conversion without a color profile. Real print colors depend on the printer, ink and paper, so use your printer's ICC profile for final print work.",
                },
                {
                    question: "What contrast ratio do I need for accessibility?",
                    answer: "WCAG 2.2 level AA requires at least 4.5:1 for normal text and 3:1 for large text (18pt, or 14pt bold). Level AAA requires 7:1 for normal text.",
                },
            ]}
        >
            <ContentBlock heading="Color formats explained">
                <SimpleTable
                    headers={["Format", "Example", "Used for"]}
                    rows={[
                        ["HEX", "#2563EB", "Web and CSS, design handoff"],
                        ["RGB", "rgb(37, 99, 235)", "Screens, CSS, image editing"],
                        ["HSL", "hsl(221, 83%, 53%)", "CSS themes, adjusting lightness"],
                        ["HSV / HSB", "hsv(221, 84%, 92%)", "Color pickers in design apps"],
                        ["CMYK", "cmyk(84%, 58%, 0%, 8%)", "Print"],
                    ]}
                />
                <p>
                    Contrast is calculated with the{" "}
                    <a className="text-brand underline" href="https://www.w3.org/TR/WCAG22/#contrast-minimum">WCAG 2.2 formula</a>. Generating codes for print? Try the <Link className="text-brand underline" href="/tools/qr-code-generator">QR Code Generator</Link> with your brand colors.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
