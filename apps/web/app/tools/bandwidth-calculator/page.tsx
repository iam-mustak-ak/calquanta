import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { BandwidthCalculator } from "@/components/calculators/BandwidthCalculator";
import { BandwidthCalculatorContent } from "@/components/calculators/BandwidthCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/bandwidth-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/bandwidth-calculator" title={toolItem?.title ?? "Calculator"} />
                <BandwidthCalculator />
                <CalculationMethod path="/tools/bandwidth-calculator" />
                
                <RelatedTools currentPath="/tools/bandwidth-calculator" />
                <BandwidthCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
