import { AdUnit } from "@/components/ads/AdUnit";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ComingSoonTool } from "@/components/tools/ComingSoonTool";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Calorie Calculator | CalQuanta",
    description: "Estimate your daily calorie needs.",
};

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <ComingSoonTool title="Calorie Calculator" />
                <div className="max-w-4xl mx-auto px-6">
                    <AdUnit slot="tools-generic" />
                </div>
                <RelatedTools currentPath="/tools/calorie-calculator" />
            </main>
            <Footer />
        </div>
    );
}
