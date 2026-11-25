import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { FinanceCalculator } from "@/components/calculators/FinanceCalculator";
import { FinanceCalculatorContent } from "@/components/calculators/FinanceCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/finance-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function FinanceCalculatorPage() {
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
            <main className="flex-1 text-slate-900 dark:text-white">
                <ToolBreadcrumbs path="/tools/finance-calculator" title={toolItem?.title ?? "Calculator"} />
                <FinanceCalculator />
                <CalculationMethod path="/tools/finance-calculator" />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/finance-calculator" />
                </div>
                <FinanceCalculatorContent />
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
