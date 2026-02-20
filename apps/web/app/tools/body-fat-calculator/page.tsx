import { AdUnit } from "@/components/ads/AdUnit";
import { BodyFatCalculator } from "@/components/calculators/BodyFatCalculator";
import { BodyFatCalculatorContent } from "@/components/calculators/BodyFatCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Body Fat Calculator | Accurate U.S. Navy Method",
    description:
        "Estimate your body fat percentage and lean body mass using the scientifically validated U.S. Navy Method accurately at home.",
    keywords: [
        "body fat calculator",
        "us navy body fat method",
        "calculate body fat percentage",
        "lean body mass calculator",
        "body composition analysis",
        "fat mass calculator",
    ],
};

export default function BodyFatCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <BodyFatCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>

                <RelatedTools currentPath="/tools/body-fat-calculator" />

                <BodyFatCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
