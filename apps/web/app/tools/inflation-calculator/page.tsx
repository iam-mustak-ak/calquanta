import { AdUnit } from "@/components/ads/AdUnit";
import { InflationCalculator } from "@/components/calculators/InflationCalculator";
import { InflationCalculatorContent } from "@/components/calculators/InflationCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Inflation Calculator | Historical & Future Purchasing Power",
    description:
        "Free inflation calculator. Calculate how much your money was worth in the past using historical CPI data or estimate future costs based on annual inflation rates.",
    keywords: [
        "inflation calculator",
        "purchasing power calculator",
        "historical cpi calculator",
        "us inflation rate",
        "money value over time",
        "future cost estimator",
        "consumer price index tool",
    ],
};

export default function InflationCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <InflationCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdUnit slot="tools-generic" />
                </div>

                <RelatedTools currentPath="/tools/inflation-calculator" />

                <InflationCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
