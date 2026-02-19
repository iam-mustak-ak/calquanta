import { AdUnit } from "@/components/ads/AdUnit";
import { BmiCalculator } from "@/components/calculators/BmiCalculator";
import { BmiCalculatorContent } from "@/components/calculators/BmiCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "BMI Calculator | CalQuanta",
    description:
        "Free BMI Calculator - Calculate your Body Mass Index for men, women, and children. Understand your healthy weight range.",
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <BmiCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/bmi-calculator" />
                <BmiCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
