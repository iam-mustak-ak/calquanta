import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { AgeCalculator } from "@/components/calculators/AgeCalculator";
import { AgeCalculatorContent } from "@/components/calculators/AgeCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/age-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function AgeCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <AgeCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdsterraResponsive />
                </div>
                <RelatedTools currentPath="/tools/age-calculator" />
                <AgeCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
