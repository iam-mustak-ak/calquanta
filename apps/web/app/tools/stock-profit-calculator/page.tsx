import { CalculationMethod } from "@/components/tools/CalculationMethod";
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
        <div className="cq-page">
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
                <CalculationMethod path="/tools/stock-profit-calculator" />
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
