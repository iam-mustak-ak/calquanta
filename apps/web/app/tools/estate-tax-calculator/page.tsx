import { EstateTaxCalculator } from "@/components/calculators/EstateTaxCalculator";
import { EstateTaxCalculatorContent } from "@/components/calculators/EstateTaxCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Estate Tax Calculator 2026-2027 | Calculate Inheritance Tax",
    description:
        "Estimate Federal Estate Tax liability for 2026/2027. Calculate taxable estate, deductions, and potential inheritance for heirs.",
    keywords: [
        "estate tax calculator",
        "inheritance tax calculator",
        "federal estate tax",
        "death tax calculator",
        "taxable estate",
        "estate planning tool",
        "gift tax exemption",
        "estate tax rates",
    ],
    alternates: {
        canonical: "/tools/estate-tax-calculator",
    },
    openGraph: {
        title: "Estate Tax Calculator - Estimate Federal Tax Liability",
        description:
            "Understand your potential estate tax liability. Plan ahead for your heirs with our free estate tax calculator.",
        type: "website",
        url: "https://calquanta.com/tools/estate-tax-calculator",
    },
};

export default function EstateTaxCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Estate Tax Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A free tool to estimate Federal Estate Tax based on gross assets, deductions, and exemptions for the current tax year.",
        featureList: [
            "Federal Estate Tax Estimation",
            "Exemption Adjustment (2026/2027)",
            "Deduction Handling (Debts, Charity, Spouse)",
            "Inheritance Visualization",
            "Effective Tax Rate Calculation",
        ],
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <EstateTaxCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/estate-tax-calculator" />
                </div>
                <EstateTaxCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
