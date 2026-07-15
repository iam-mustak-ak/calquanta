import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { StockProfitCalculator } from "@/components/calculators/StockProfitCalculator";
import { StockProfitCalculatorContent } from "@/components/calculators/StockProfitCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/stock-profit-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StockProfitCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Stock Profit Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A free tool to calculate stock profit, loss, ROI, and break-even points including trade commissions.",
        featureList: [
            "Profit and Loss Calculation",
            "ROI Percentage",
            "Commission Handling",
            "Visual Breakdown Chart",
            "Break-Even Analysis",
        ],
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <StockProfitCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/stock-profit-calculator" />
                </div>
                <StockProfitCalculatorContent />
            </main>
            <div className="print:hidden">
                <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
                <Footer />
            </div>
        </div>
    );
}
