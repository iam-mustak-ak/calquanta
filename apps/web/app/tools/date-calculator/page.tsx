import { DateCalculator } from "@/components/calculators/DateCalculator";
import { DateCalculatorContent } from "@/components/calculators/DateCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/date-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function DateCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Date Calculator",
        description:
            "A precise calendar utility engineered to calculate past or future dates across years, months, weeks, and days while intelligently avoiding irregular leap-year or month-end errors.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/date-calculator",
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
                <DateCalculator />

                <div className="print:hidden">
                    <div className="max-w-4xl mx-auto px-6">
                        <AdsterraResponsive />
                    </div>
                </div>

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/date-calculator" />
                </div>
                <DateCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
