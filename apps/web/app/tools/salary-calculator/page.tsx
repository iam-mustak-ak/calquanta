import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryCalculatorContent } from "@/components/calculators/SalaryCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/salary-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function SalaryCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        name: "Salary Calculator",
        description:
            "A free tool to calculate net pay and taxes based on annual salary.",
        brand: {
            "@type": "Brand",
            name: "CalQuanta",
        },
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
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
                <SalaryCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/salary-calculator" />
                </div>
                <SalaryCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
