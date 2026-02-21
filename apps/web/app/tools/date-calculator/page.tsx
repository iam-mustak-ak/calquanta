import { DateCalculator } from "@/components/calculators/DateCalculator";
import { DateCalculatorContent } from "@/components/calculators/DateCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Date Calculator | Add & Subtract Years, Months, and Days",
    description:
        "Easily add or subtract time directly from any calendar date. Avoid mental math for deadlines across years, months, weeks, and days.",
    keywords: [
        "date calculator",
        "add days to date",
        "subtract days from date",
        "date addition",
        "calculate future date",
        "calculate past date",
        "calendar days calculator",
    ],
    openGraph: {
        title: "Date Calculator | Add & Subtract Calendar Durations",
        description:
            "Effortlessly calculate future or past deadlines by adding or subtracting years, months, weeks, and days to any specific calendar date.",
        type: "website",
        url: "https://calquanta.com/tools/date-calculator",
    },
};

export default function DateCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Date Calculator",
        description:
            "A precise calendar utility engineered to calculate past or future dates across years, months, weeks, and days while intelligently avoiding irregular leap-year or month-end errors.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://calquanta.com/tools/date-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <DateCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/date-calculator" />
                </div>
                <DateCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
