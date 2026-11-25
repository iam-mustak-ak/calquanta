import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { TipCalculator } from "@/components/calculators/TipCalculator";
import { TipCalculatorContent } from "@/components/calculators/TipCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/tip-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function TipCalculatorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/tip-calculator" title={toolItem?.title ?? "Calculator"} />
                <TipCalculator />
                <CalculationMethod path="/tools/tip-calculator" />

                <RelatedTools currentPath="/tools/tip-calculator" />

                <TipCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
