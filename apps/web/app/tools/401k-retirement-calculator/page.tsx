import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { Retirement401kCalculator } from "@/components/calculators/Retirement401kCalculator";
import { Retirement401kCalculatorContent } from "@/components/calculators/Retirement401kCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/401k-retirement-calculator"));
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
                <ToolBreadcrumbs path="/tools/401k-retirement-calculator" title={toolItem?.title ?? "Calculator"} />
                <Retirement401kCalculator />
                <CalculationMethod path="/tools/401k-retirement-calculator" />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/401k-retirement-calculator" />
                </div>
                <Retirement401kCalculatorContent />
            </main>
            
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
