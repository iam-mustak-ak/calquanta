import { AdUnit } from "@/components/ads/AdUnit";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ToolsBrowser } from "@/components/tools/ToolsBrowser";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Financial Tools Directory | Loans, Investment & Savings Calculators",
    description:
        "Browse our complete collection of free financial calculators. From mortgage planning to retirement strategies, find the right tool for your money.",
    openGraph: {
        title: "CalQuanta Financial Tools Directory",
        description:
            "Complete suite of professional financial calculators for every need.",
        type: "website",
        url: "https://calquanta.com/tools",
    },
};

export default function ToolsPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Financial Tools Directory",
        description: "A collection of financial calculators and tools.",
        mainEntity: {
            "@type": "ItemList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Mortgage Calculator",
                    url: "https://calquanta.com/tools/mortgage-calculator",
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Auto Loan Estimator",
                    url: "https://calquanta.com/tools/auto-loan-estimator",
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Compound Interest Calculator",
                    url: "https://calquanta.com/tools/compound-interest-calculator",
                },
            ],
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            {/* Search Bar Removed */}

            <div className="max-w-7xl mx-auto w-full px-6 mt-4">
                <AdUnit slot="tools-directory-top" />
            </div>

            <Suspense
                fallback={
                    <div className="p-8 text-center">Loading tools...</div>
                }
            >
                <ToolsBrowser />
            </Suspense>
            <Footer />
        </div>
    );
}
