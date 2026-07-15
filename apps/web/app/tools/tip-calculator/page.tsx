import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { TipCalculator } from "@/components/calculators/TipCalculator";
import { TipCalculatorContent } from "@/components/calculators/TipCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/tip-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function TipCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Tip Calculator",
        description:
            "Calculate tip amounts and split the bill equally among any number of people.",
        url: "https://www.calquanta.com/tools/tip-calculator",
        applicationCategory: "FinanceApplication",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <TipCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdsterraResponsive />
                </div>

                <RelatedTools currentPath="/tools/tip-calculator" />

                <TipCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
