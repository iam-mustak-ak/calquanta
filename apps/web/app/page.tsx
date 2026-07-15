import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PopularTools } from "@/components/landing/PopularTools";
import { TrustStats } from "@/components/landing/TrustStats";
import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "CalQuanta | Universal Calculator & Modern Financial Tools",
    description:
        "Professional-grade calculators for finance, health, fitness, and daily utilities. Accurate, fast, and free to use for smart decisions.",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "CalQuanta - Calculations Made Simple",
        description:
            "Smart decisions start with precise tools. Explore our suite of universal calculators for finance, health, and more.",
        type: "website",
        url: "https://www.calquanta.com",
    },
};

export default function Page() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "CalQuanta",
        url: "https://www.calquanta.com",
        potentialAction: {
            "@type": "SearchAction",
            target: "https://www.calquanta.com/search?q={search_term_string}",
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
                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>
                <PopularTools />
                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>
                <HowItWorks />
                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>
                <FAQSection />
            </main>
            <Footer />
        </div>
    );
}
