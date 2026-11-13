import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { EmergencyFundCalculator } from "@/components/calculators/EmergencyFundCalculator";
import { EmergencyFundCalculatorContent } from "@/components/calculators/EmergencyFundCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/emergency-fund-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function EmergencyFundCalculatorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/emergency-fund-calculator" title={toolItem?.title ?? "Calculator"} />
                <EmergencyFundCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/emergency-fund-calculator" />
                </div>
                <EmergencyFundCalculatorContent />
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
