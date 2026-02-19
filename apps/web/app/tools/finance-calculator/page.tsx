import { FinanceCalculator } from "@/components/calculators/FinanceCalculator";
import { FinanceCalculatorContent } from "@/components/calculators/FinanceCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Finance Calculator (TVM) | Time Value of Money Solver",
    description:
        "Free financial calculator for Time Value of Money (TVM). Solve for Future Value (FV), Present Value (PV), Interest Rate, Periods (N), or Payments (PMT).",
    keywords: [
        "finance calculator",
        "tvm calculator",
        "time value of money",
        "future value calculator",
        "present value calculator",
        "financial math tool",
        "loan calculator",
        "financial analyst tool",
    ],
    alternates: {
        canonical: "/tools/finance-calculator",
    },
    openGraph: {
        title: "Finance Calculator (TVM) - Solve Complex Problems",
        description:
            "A powerful Time Value of Money (TVM) calculator for financial professionals and students. Solve for any variable.",
        type: "website",
        url: "https://calquanta.com/tools/finance-calculator",
    },
};

export default function FinanceCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Finance Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "Calculate financial Time Value of Money parameters: FV, PV, N, I/Y, PMT.",
        featureList: [
            "Calculate Future Value",
            "Calculate Present Value",
            "Calculate Number of Periods",
            "Calculate Interest Rate",
            "Calculate Payments",
            "Beginning/End Mode",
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
            <main className="flex-1 text-slate-900 dark:text-white">
                <FinanceCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/finance-calculator" />
                </div>
                <FinanceCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
