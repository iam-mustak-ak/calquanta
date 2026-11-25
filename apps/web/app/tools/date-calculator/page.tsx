import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { DateCalculator } from "@/components/calculators/DateCalculator";
import { DateCalculatorContent } from "@/components/calculators/DateCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/date-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function DateCalculatorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/date-calculator" title={toolItem?.title ?? "Calculator"} />
                <DateCalculator />
                <CalculationMethod path="/tools/date-calculator" />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/date-calculator" />
                </div>
                <DateCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
