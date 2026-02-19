import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { MortgageCalculatorContent } from "@/components/calculators/MortgageCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { mortgageFaqs } from "@/data/mortgage-faqs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mortgage Calculator | Free Monthly Payment & Amortization Estimator",
    description:
        "Calculate accurate monthly mortgage payments including principal, interest, taxes, and insurance (PITI). View your complete amortization schedule and payoff date.",
    keywords: [
        "mortgage calculator",
        "home loan calculator",
        "monthly payment estimator",
        "amortization schedule",
        "PITI calculator",
        "housing market tool",
        "interest rate calculator",
        "real estate finance",
    ],
    alternates: {
        canonical: "/tools/mortgage-calculator",
    },
    openGraph: {
        title: "Mortgage Calculator - CalQuanta",
        description:
            "Estimate your monthly payments and see how interest rates affect your home loan with our free, professional-grade mortgage calculator.",
        type: "website",
        url: "https://calquanta.com/tools/mortgage-calculator",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Mortgage Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A comprehensive mortgage calculator that estimates monthly payments including principal, interest, taxes, and insurance.",
        featureList: [
            "Monthly Payment Calculation",
            "Amortization Schedule",
            "Tax and Insurance Estimation",
            "PMI Calculation",
        ],
        mainEntity: {
            "@type": "FAQPage",
            mainEntity: mortgageFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                },
            })),
        },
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
                <MortgageCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/mortgage-calculator" />
                </div>
                <div className="print:hidden">
                    <MortgageCalculatorContent />
                </div>
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
