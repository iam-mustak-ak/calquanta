import { AdUnit } from "@/components/ads/AdUnit";
import { SpeedCalculator } from "@/components/calculators/SpeedCalculator";
import { SpeedCalculatorContent } from "@/components/calculators/SpeedCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Speed, Distance & Time Calculator | CalQuanta",
    description:
        "Calculate speed, distance, or time with our precision physics tool. Supports km/h, mph, knots, m/s and more with instant unit conversions.",
    keywords: [
        "speed calculator",
        "distance calculator",
        "time calculator",
        "mph to kmh",
        "knots to mph",
        "physics tools",
    ],
};

export default function SpeedCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <SpeedCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/speed-calculator" />
                <SpeedCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
