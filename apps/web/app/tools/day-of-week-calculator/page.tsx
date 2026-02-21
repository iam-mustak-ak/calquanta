import { DayOfWeekCalculator } from "@/components/calculators/DayOfWeekCalculator";
import { DayOfWeekCalculatorContent } from "@/components/calculators/DayOfWeekCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Day of the Week Calculator | What day were you born?",
    description:
        "Instantly find exactly what day of the week any historical or future calendar date falls on. Outputs the week of the year and leap year status.",
    keywords: [
        "day of week calculator",
        "what day of the week",
        "weekday calculator",
        "find day of week from date",
        "what day was I born on",
        "leap year calculator",
    ],
    openGraph: {
        title: "Day of the Week Calculator | Determine Any Calendar Day",
        description:
            "Find the precise weekday for any date in history or the future using instantaneous calendar math, including week-of-year and leap-status tracking.",
        type: "website",
        url: "https://calquanta.com/tools/day-of-week-calculator",
    },
};

export default function DayOfWeekCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Day of the Week Calculator",
        description:
            "An analytical utility that ingests numerical calendar strings and deduces the resulting weekday, week of the year, and leap-year attributes.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://calquanta.com/tools/day-of-week-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <DayOfWeekCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/day-of-week-calculator" />
                </div>
                <DayOfWeekCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
