import { AdUnit } from "@/components/ads/AdUnit";
import { BandwidthCalculator } from "@/components/calculators/BandwidthCalculator";
import { BandwidthCalculatorContent } from "@/components/calculators/BandwidthCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Bandwidth Calculator | Download Time & Speed Converter",
    description:
        "Calculate how long it takes to download a file with your internet speed. Convert between Mbps, MB/s, GB, and more.",
    keywords: [
        "bandwidth calculator",
        "download time calculator",
        "internet speed test",
        "mbps to mb converter",
        "file transfer time",
    ],
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <BandwidthCalculator />
                <div className="max-w-4xl mx-auto px-6 mt-12">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/bandwidth-calculator" />
                <BandwidthCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
