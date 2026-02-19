import { AutoLoanCalculator } from "@/components/calculators/AutoLoanCalculator";
import { AutoLoanCalculatorContent } from "@/components/calculators/AutoLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Auto Loan Estimator | Calculate Car Payments & Interest",
    description:
        "Estimate your monthly car payments with our free auto loan calculator. Factor in trade-in value, down payment, sales tax, and fees.",
    openGraph: {
        title: "Auto Loan Estimator - CalQuanta",
        description:
            "Plan your next vehicle purchase with accurate monthly payment estimates.",
        type: "website",
        url: "https://calquanta.com/tools/auto-loan-estimator",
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
