import { AdUnit } from "@/components/ads/AdUnit";
import { CalorieCalculator } from "@/components/calculators/CalorieCalculator";
import { CalorieCalculatorContent } from "@/components/calculators/CalorieCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Calorie Calculator (TDEE) | CalQuanta",
    description:
        "Calculate your daily calorie needs for weight loss, maintenance, or muscle gain. Based on the Mifflin-St Jeor equation.",
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <CalorieCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/calorie-calculator" />
                <CalorieCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
