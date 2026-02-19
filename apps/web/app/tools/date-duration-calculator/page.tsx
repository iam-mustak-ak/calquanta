import { AdUnit } from "@/components/ads/AdUnit";
import { DateDurationCalculator } from "@/components/calculators/DateDurationCalculator";
import { DateDurationContent } from "@/components/calculators/DateDurationContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Date Duration Calculator | Days Between Dates",
    description:
        "Free tool to calculate the number of years, months, weeks, and days between two dates. Ideal for project planning and milestone tracking.",
    keywords: [
        "date duration calculator",
        "days between dates",
        "days until",
        "date difference",
        "age calculator",
        "time between dates",
        "countdown calculator",
    ],
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <DateDurationCalculator />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <AdUnit slot="tools-generic" />
                    <RelatedTools currentPath="/tools/date-duration-calculator" />
                </div>
                <DateDurationContent />
            </main>
            <Footer />
        </div>
    );
}
