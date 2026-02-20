import { AdUnit } from "@/components/ads/AdUnit";
import { RothIraCalculator } from "@/components/calculators/RothIraCalculator";
import { RothIraCalculatorContent } from "@/components/calculators/RothIraCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Roth IRA Calculator | Visualize Tax-Free Retirement Growth",
    description:
        "Free Roth IRA calculator. Project your retirement savings, see the power of tax-free growth, and calculate potential tax savings vs Traditional IRAs.",
    keywords: [
        "roth ira calculator",
        "retirement savings planner",
        "tax-free retirement growth",
        "roth vs traditional ira",
        "compound interest calculator",
        "ira contribution limits",
        "retirement nest egg projector",
    ],
};

export default function RothIraCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <RothIraCalculator />

                <div className="max-w-4xl mx-auto px-6 mt-12 print:hidden">
                    <AdUnit slot="tools-generic" />
                </div>

                <RelatedTools currentPath="/tools/roth-ira-calculator" />

                <RothIraCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
