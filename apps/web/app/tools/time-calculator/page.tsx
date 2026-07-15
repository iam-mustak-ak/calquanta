import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { TimeCalculator } from "@/components/calculators/TimeCalculator";
import { TimeCalculatorContent } from "@/components/calculators/TimeCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/time-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function TimeCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Time Calculator",
        description:
            "A precise utility engineered to measure time duration, subtract hours and minutes, and calculate absolute time drift.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/time-calculator",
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
                <TimeCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/time-calculator" />
                </div>

                <TimeCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
