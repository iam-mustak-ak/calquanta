import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { FinanceCalculator } from "@/components/calculators/FinanceCalculator";
import { FinanceCalculatorContent } from "@/components/calculators/FinanceCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/finance-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function FinanceCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Finance Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "Calculate financial Time Value of Money parameters: FV, PV, N, I/Y, PMT.",
        featureList: [
            "Calculate Future Value",
            "Calculate Present Value",
            "Calculate Number of Periods",
            "Calculate Interest Rate",
            "Calculate Payments",
            "Beginning/End Mode",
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
            <main className="flex-1 text-slate-900 dark:text-white">
                <FinanceCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/finance-calculator" />
                </div>
                <FinanceCalculatorContent />
            </main>
            <div className="print:hidden">
                <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
                <Footer />
            </div>
        </div>
    );
}
