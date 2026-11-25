import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { InflationCalculator } from "@/components/calculators/InflationCalculator";
import { InflationCalculatorContent } from "@/components/calculators/InflationCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/inflation-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function InflationCalculatorPage() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/inflation-calculator" title={toolItem?.title ?? "Calculator"} />
                <InflationCalculator />
                <CalculationMethod path="/tools/inflation-calculator" />

                <RelatedTools currentPath="/tools/inflation-calculator" />

                <InflationCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
