import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { StudentLoanCalculator } from "@/components/calculators/StudentLoanCalculator";
import { StudentLoanCalculatorContent } from "@/components/calculators/StudentLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/student-loan-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StudentLoanCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        name: "Student Loan Calculator",
        description:
            "A free calculator to estimate student loan payments and interest costs.",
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
                <StudentLoanCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/student-loan-calculator" />
                </div>
                <StudentLoanCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
