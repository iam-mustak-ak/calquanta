import { CompoundInterestCalculator } from "@/components/calculators/CompoundInterestCalculator";
import { CompoundInterestCalculatorContent } from "@/components/calculators/CompoundInterestCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Compound Interest Calculator - Investment & Savings Growth",
    description:
        "Visualize how your money grows over time with the power of compounding interest. Calculate daily, monthly, or annual compounding with regular contributions.",
    keywords: [
        "compound interest calculator",
        "investment growth",
        "savings calculator",
        "interest rate calculator",
        "financial growth tool",
        "compounding period",
        "future value calculator",
        "compound interest formula",
    ],
    alternates: {
        canonical: "/tools/compound-interest-calculator",
    },
    openGraph: {
        title: "Compound Interest Calculator - See Your Money Grow",
        description:
            "Visualize the power of compound interest. Calculate how much your savings or investments will grow over time.",
        type: "website",
        url: "https://calquanta.com/tools/compound-interest-calculator",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Compound Interest Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A powerful tool to calculate investment growth using compound interest formulas.",
        featureList: [
            "Monthly Contribution Inputs",
            "Annual Interest Rate",
            "Growth Visualization Chart",
            "Yearly Breakdown Table",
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
                <CompoundInterestCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/compound-interest-calculator" />
                </div>
                <CompoundInterestCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
