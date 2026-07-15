import { DayOfWeekCalculator } from "@/components/calculators/DayOfWeekCalculator";
import { DayOfWeekCalculatorContent } from "@/components/calculators/DayOfWeekCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/day-of-week-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function DayOfWeekCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Day of the Week Calculator",
        description:
            "An analytical utility that ingests numerical calendar strings and deduces the resulting weekday, week of the year, and leap-year attributes.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/day-of-week-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <DayOfWeekCalculator />

                <div className="print:hidden">
                    <div className="max-w-4xl mx-auto px-6">
                        <AdsterraResponsive />
                    </div>
                </div>

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/day-of-week-calculator" />
                </div>
                <DayOfWeekCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
