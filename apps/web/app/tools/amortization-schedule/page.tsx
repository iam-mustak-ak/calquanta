import { AmortizationCalculator } from "@/components/calculators/AmortizationCalculator";
import { AmortizationScheduleContent } from "@/components/calculators/AmortizationScheduleContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Amortization Schedule Calculator | Loan Payoff Table & Graph",
    description:
        "Generate a detailed amortization schedule for any loan. See exactly how much principal and interest you pay each month with our free amortization calculator.",
    keywords: [
        "amortization schedule",
        "loan amortization calculator",
        "mortgage amortization",
        "principal and interest breakdown",
        "loan payoff schedule",
        "amortization table",
        "monthly loan breakdown",
    ],
    alternates: {
        canonical: "/tools/amortization-schedule",
    },
    openGraph: {
        title: "Amortization Schedule Calculator - Loan Payoff Breakdown",
        description:
            "Visualize your loan payoff timeline with our free amortization calculator. Export your schedule to PDF or print it instantly.",
        type: "website",
        url: "https://calquanta.com/tools/amortization-schedule",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Amortization Schedule Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A comprehensive tool to generate loan amortization schedules with principal and interest breakdown.",
        featureList: [
            "Monthly Payment Calculation",
            "Principal vs Interest Visualization",
            "Full Amortization Table",
            "Export to PDF and CSV",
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
                <AmortizationCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/amortization-schedule" />
                </div>
                <AmortizationScheduleContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
