import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { AmortizationCalculator } from "@/components/calculators/AmortizationCalculator";
import { AmortizationScheduleContent } from "@/components/calculators/AmortizationScheduleContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/amortization-schedule"));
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
                <ToolBreadcrumbs path="/tools/amortization-schedule" title={toolItem?.title ?? "Calculator"} />
                <AmortizationCalculator />
                <CalculationMethod path="/tools/amortization-schedule" />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/amortization-schedule" />
                </div>
                <AmortizationScheduleContent />
            </main>
            
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
