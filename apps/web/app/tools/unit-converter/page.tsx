import Link from "next/link";
import { UnitConverter } from "@/components/calculators/UnitConverter";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/unit-converter";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Unit Converter"
            tool={<UnitConverter />}
            faqs={[
                {
                    question: "How many feet are in a meter?",
                    answer: "One meter is about 3.28084 feet. One foot is exactly 0.3048 meters, so divide meters by 0.3048 to get feet.",
                },
                {
                    question: "How do I convert pounds to kilograms?",
                    answer: "Multiply pounds by 0.45359237, the exact definition of a pound. For a quick estimate, divide by 2.2: 150 lb is about 68 kg.",
                },
                {
                    question: "Is a US gallon the same as a UK gallon?",
                    answer: "No. A US gallon is 3.785 liters, while an imperial (UK) gallon is 4.546 liters, about 20% larger. US cups, pints and quarts are also smaller than their imperial versions.",
                },
                {
                    question: "Why is my 1 TB drive shown as 931 GB?",
                    answer: "Drive makers use decimal units (1 TB = 10¹² bytes) while many operating systems report binary units (1 TiB = 2⁴⁰ bytes). 10¹² bytes is about 931 GiB, which the system may label GB.",
                },
            ]}
        >
            <ContentBlock heading="Common conversions">
                <SimpleTable
                    headers={["Convert", "Multiply by", "Example"]}
                    rows={[
                        ["Inches → centimeters", "2.54", "12 in = 30.48 cm"],
                        ["Feet → meters", "0.3048", "6 ft = 1.8288 m"],
                        ["Miles → kilometers", "1.609344", "10 mi = 16.09 km"],
                        ["Pounds → kilograms", "0.45359237", "150 lb = 68.04 kg"],
                        ["Ounces → grams", "28.3495", "8 oz = 226.8 g"],
                        ["US gallons → liters", "3.78541", "5 gal = 18.93 L"],
                        ["Square feet → square meters", "0.092903", "1,000 ft² = 92.9 m²"],
                        ["Acres → hectares", "0.404686", "10 acres = 4.05 ha"],
                    ]}
                />
                <p>
                    Conversion factors follow the international yard and pound agreement and{" "}
                    <a className="text-brand underline" href="https://www.nist.gov/pml/owm/metric-si/si-units">NIST SI guidance</a>. Converting temperatures? Use the <Link className="text-brand underline" href="/tools/temperature-calculator">Temperature Calculator</Link>. For download times, use the <Link className="text-brand underline" href="/tools/bandwidth-calculator">Bandwidth Calculator</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
