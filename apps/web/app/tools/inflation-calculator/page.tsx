import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { InflationCalculator } from "@/components/calculators/InflationCalculator";
import { InflationCalculatorContent } from "@/components/calculators/InflationCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/inflation-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function InflationCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <InflationCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdsterraResponsive />
                </div>

                <RelatedTools currentPath="/tools/inflation-calculator" />

                <InflationCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
