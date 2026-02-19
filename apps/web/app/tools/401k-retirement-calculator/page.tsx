import { AdUnit } from "@/components/ads/AdUnit";
import { Retirement401kCalculator } from "@/components/calculators/Retirement401kCalculator";
import { Retirement401kCalculatorContent } from "@/components/calculators/Retirement401kCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "401(k) Retirement Calculator | Estimate 401k Balance & Growth",
    description:
        "Plan your retirement with our free 401(k) projection tool. Estimate your future nest egg based on salary, contributions, employer match, + annual returns.",
    keywords: [
        "401k calculator",
        "retirement planner",
        "401k contribution calculator",
        "employer match calculator",
        "retirement savings tool",
        "investment growth",
        "pension calculator",
        "traditional vs roth 401k",
    ],
    alternates: {
        canonical: "/tools/401k-retirement-calculator",
    },
    openGraph: {
        title: "401(k) Retirement Planner - Estimate Your Savings",
        description:
            "Will you have enough to retire? Calculate your 401(k) growth with employer matching and annual returns.",
        type: "website",
        url: "https://calquanta.com/tools/401k-retirement-calculator",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta 401(k) Retirement Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A comprehensive tool to forecast 401(k) growth including employer matching and salary increases.",
        featureList: [
            "Employer Match Calculation",
            "Salary Increase Projections",
            "Retirement Income Estimation",
            "Growth Visualization",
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
                <Retirement401kCalculator />

                <div className="max-w-4xl mx-auto px-6">
                    <AdUnit slot="401k-calc-top" />
                </div>

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/401k-retirement-calculator" />
                </div>
                <Retirement401kCalculatorContent />
            </main>
            <div className="print:hidden">
                <Footer />
            </div>
        </div>
    );
}
