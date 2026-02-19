import { AdUnit } from "@/components/ads/AdUnit";
import { AgeCalculator } from "@/components/calculators/AgeCalculator";
import { AgeCalculatorContent } from "@/components/calculators/AgeCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Age Calculator | CalQuanta",
    description:
        "Calculate your exact age in years, months, and days. Track your next birthday and discover your zodiac profile with our precision age tool.",
    keywords: [
        "age calculator",
        "birthday countdown",
        "date of birth",
        "calculate age",
        "how old am i",
    ],
};

export default function AgeCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <AgeCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/age-calculator" />
                <AgeCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
