import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { CompoundInterestCalculator } from "@/components/calculators/CompoundInterestCalculator";
import { CompoundInterestCalculatorContent } from "@/components/calculators/CompoundInterestCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/compound-interest-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/compound-interest-calculator" title={toolItem?.title ?? "Calculator"} />
                <CompoundInterestCalculator />
                <CalculationMethod path="/tools/compound-interest-calculator" />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/compound-interest-calculator" />
                </div>
                <CompoundInterestCalculatorContent />
            </main>
            
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
