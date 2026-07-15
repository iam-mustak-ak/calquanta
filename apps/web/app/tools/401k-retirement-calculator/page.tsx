import { Retirement401kCalculator } from "@/components/calculators/Retirement401kCalculator";
import { Retirement401kCalculatorContent } from "@/components/calculators/Retirement401kCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/401k-retirement-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta 401(k) Retirement Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A comprehensive tool to forecast 401(k) growth including employer matching and salary increases.",
        featureList: [
            "Employer Match Calculation",
            "Salary Increase Projections",
            "Retirement Income Estimation",
            "Growth Visualization",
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
                <Retirement401kCalculator />

                <div className="print:hidden">
                    <div className="max-w-4xl mx-auto px-6">
                        <AdsterraResponsive />
                    </div>
                </div>

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/401k-retirement-calculator" />
                </div>
                <Retirement401kCalculatorContent />
            </main>
            <div className="print:hidden">
                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>
            </div>
            <div className="print:hidden">
                <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
                <Footer />
            </div>
        </div>
    );
}
