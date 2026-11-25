import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { SpeedCalculator } from "@/components/calculators/SpeedCalculator";
import { SpeedCalculatorContent } from "@/components/calculators/SpeedCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/speed-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function SpeedCalculatorPage() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/speed-calculator" title={toolItem?.title ?? "Calculator"} />
                <SpeedCalculator />
                <CalculationMethod path="/tools/speed-calculator" />
                
                <RelatedTools currentPath="/tools/speed-calculator" />
                <SpeedCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
