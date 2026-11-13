import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { StockProfitCalculator } from "@/components/calculators/StockProfitCalculator";
import { StockProfitCalculatorContent } from "@/components/calculators/StockProfitCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/stock-profit-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StockProfitCalculatorPage() {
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
                <ToolBreadcrumbs path="/tools/stock-profit-calculator" title={toolItem?.title ?? "Calculator"} />
                <StockProfitCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/stock-profit-calculator" />
                </div>
                <StockProfitCalculatorContent />
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
