import { AdUnit } from "@/components/ads/AdUnit";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PopularTools } from "@/components/landing/PopularTools";
import { TrustStats } from "@/components/landing/TrustStats";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "CalQuanta | Modern Financial Calculators for Smart Decisions",
    description:
        "Professional-grade financial tools for mortgage, loans, investments, and retirement planning. Accurate, fast, and free to use.",
    openGraph: {
        title: "CalQuanta - Financial Planning Made Simple",
        description:
            "Smart financial decisions start with precise tools. Explore our suite of calculators.",
        type: "website",
        url: "https://calquanta.com",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "CalQuanta",
        url: "https://calquanta.com",
        potentialAction: {
            "@type": "SearchAction",
            target: "https://calquanta.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-[#0d141b] selection:bg-brand/30 min-h-screen font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <HeroSection />
                <TrustStats />
                <PopularTools />
                <div className="max-w-7xl mx-auto px-6">
                    <AdUnit slot="home-middle" />
                </div>
                <HowItWorks />
                <FinalCTA />
            </main>
            <Footer />
        </div>
    );
}
