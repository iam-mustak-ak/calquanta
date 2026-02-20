import { AdUnit } from "@/components/ads/AdUnit";
import { TemperatureCalculator } from "@/components/calculators/TemperatureCalculator";
import { TemperatureCalculatorContent } from "@/components/calculators/TemperatureCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Temperature Calculator | Quick Celsius, Fahrenheit, Kelvin Converter",
    description:
        "Free high-precision temperature converter. Convert instantly between Celsius, Fahrenheit, Kelvin, and Rankine for science, engineering, and travel.",
    keywords: [
        "temperature calculator",
        "celsius to fahrenheit converter",
        "fahrenheit to celsius",
        "kelvin converter",
        "thermometer scale",
        "rankine scale conversion",
        "scientific temperature tools",
    ],
};

export default function TemperatureCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <TemperatureCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdUnit slot="tools-generic" />
                </div>

                <RelatedTools currentPath="/tools/temperature-calculator" />

                <TemperatureCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
