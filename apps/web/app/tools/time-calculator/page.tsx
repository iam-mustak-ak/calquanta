import { TimeCalculator } from "@/components/calculators/TimeCalculator";
import { TimeCalculatorContent } from "@/components/calculators/TimeCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Time Calculator | Add, Subtract & Find Time Differences",
    description:
        "Easily add, subtract, and find the exact duration between two clock times. Our time calculator maps the total duration across hours, minutes, and seconds.",
    keywords: [
        "time calculator",
        "calculate time duration",
        "add time",
        "subtract time",
        "time difference calculator",
        "hours and minutes calculator",
        "time duration tool",
    ],
    openGraph: {
        title: "Time Calculator | Add, Subtract & Find Differences",
        description:
            "Effortlessly calculate the displacement and duration between multiple time codes.",
        type: "website",
        url: "https://calquanta.com/tools/time-calculator",
    },
};

export default function TimeCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Time Calculator",
        description:
            "A precise utility engineered to measure time duration, subtract hours and minutes, and calculate absolute time drift.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://calquanta.com/tools/time-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <TimeCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/time-calculator" />
                </div>

                <TimeCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
