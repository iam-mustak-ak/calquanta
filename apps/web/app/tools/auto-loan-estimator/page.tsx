import { AutoLoanCalculator } from "@/components/calculators/AutoLoanCalculator";
import { AutoLoanCalculatorContent } from "@/components/calculators/AutoLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Auto Loan Calculator 2026 - Estimate Car Payments & Interest",
    description:
        "Calculate accurate monthly car payments with our free Auto Loan Estimator. Factor in trade-in value, down payment, sales tax, fees, and interest rates.",
    keywords: [
        "auto loan calculator",
        "car loan estimator",
        "monthly car payment",
        "auto finance tool",
        "car interest calculator",
        "vehicle loan calculator",
        "trade-in value calculator",
        "car payment calculator with tax",
    ],
    alternates: {
        canonical: "/tools/auto-loan-estimator",
    },
    openGraph: {
        title: "Auto Loan Calculator - Estimate Monthly Payments",
        description:
            "Plan your next vehicle purchase with accurate monthly payment estimates including tax, title, and trade-in value.",
        url: "https://calquanta.com/tools/auto-loan-estimator",
        type: "website",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Auto Loan Estimator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            url: "https://calquanta.com/tools/auto-loan-estimator",
        },
        description:
            "A comprehensive auto loan calculator to estimate monthly car payments, total interest, and tax.",
        featureList: [
            "Monthly Payment Calculation",
            "Trade-in Value Integration",
            "Sales Tax & Fees Calculation",
            "Amortization Schedule",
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
                <AutoLoanCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/auto-loan-estimator" />
                </div>
                <AutoLoanCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
