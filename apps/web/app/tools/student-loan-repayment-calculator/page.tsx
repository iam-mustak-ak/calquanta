import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { StudentLoanRepaymentCalculator } from "@/components/calculators/StudentLoanRepaymentCalculator";
import { StudentLoanRepaymentCalculatorContent } from "@/components/calculators/StudentLoanRepaymentCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";


const toolItem = toolsData.find((t) => t.href.includes("/student-loan-repayment-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StudentLoanRepaymentCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        name: "Student Loan Repayment Calculator",
        description:
            "A calculator to estimate time to payoff for student loans based on monthly payment.",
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
                <StudentLoanRepaymentCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/student-loan-repayment-calculator" />
                </div>
                <StudentLoanRepaymentCalculatorContent />
            </main>
            <div className="max-w-4xl mx-auto px-6 mb-8"><AdsterraResponsive /></div>
            <Footer />
        </div>
    );
}
