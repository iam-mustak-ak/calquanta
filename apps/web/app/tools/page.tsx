import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ToolsBrowser } from "@/components/tools/ToolsBrowser";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Universal Calculator Directory | Finance, Health, Date & Time",
    description:
        "Browse our complete collection of free online calculators. From mortgage planning to fitness tracking and date calculations.",
    alternates: {
        canonical: "/tools",
    },
    openGraph: {
        title: "CalQuanta Universal Tools Directory",
        description:
            "Complete suite of professional calculators for every need.",
        type: "website",
        url: "https://www.calquanta.com/tools",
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
                    url: "https://www.calquanta.com/tools/mortgage-calculator",
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Auto Loan Estimator",
                    url: "https://www.calquanta.com/tools/auto-loan-estimator",
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Compound Interest Calculator",
                    url: "https://www.calquanta.com/tools/compound-interest-calculator",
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
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>

            <Suspense
                fallback={
                    <div className="p-8 text-center">Loading tools...</div>
                }
            >
                <ToolsBrowser />
            </Suspense>
            <div className="max-w-4xl mx-auto px-6 mb-8">
                <AdsterraResponsive />
            </div>
            <Footer />
        </div>
    );
}
