import { EmergencyFundCalculator } from "@/components/calculators/EmergencyFundCalculator";
import { EmergencyFundCalculatorContent } from "@/components/calculators/EmergencyFundCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Emergency Fund Calculator | How Much Should You Save?",
    description:
        "Determine exactly how much you need to save for a 3-6 month emergency fund. Breakdown essential expenses to build a secure financial safety net.",
    keywords: [
        "emergency fund calculator",
        "savings goal calculator",
        "financial safety net",
        "monthly expense calculator",
        "rainy day fund",
        "personal finance tool",
        "savings planner",
        "financial resilience",
    ],
    alternates: {
        canonical: "/tools/emergency-fund-calculator",
    },
    openGraph: {
        title: "Emergency Fund Calculator - Build Your Safety Net",
        description:
            "Are you prepared for the unexpected? Calculate your ideal emergency fund size based on your monthly expenses.",
        type: "website",
        url: "https://calquanta.com/tools/emergency-fund-calculator",
    },
};

export default function EmergencyFundCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Emergency Fund Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A free tool to help you calculate and plan your emergency fund savings goal based on monthly expenses.",
        featureList: [
            "Monthly Expense Breakdown",
            "Customizable Target Duration (1-12 months)",
            "Savings Progress Tracking",
            "Shortfall Analysis",
            "Visual Progress Indicator",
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
                <EmergencyFundCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/emergency-fund-calculator" />
                </div>
                <EmergencyFundCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
