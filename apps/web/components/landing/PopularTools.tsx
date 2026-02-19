import { ArrowRight, Banknote, Home, TrendingUp } from "lucide-react";
import Link from "next/link";
import { ToolCard } from "./ToolCard";

export function PopularTools() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="flex items-end justify-between mb-12">
                <div className="max-w-lg">
                    <h2 className="text-3xl font-black text-[#0d141b] dark:text-white mb-4">
                        Popular Financial Tools
                    </h2>
                    <p className="text-[#4c739a] dark:text-slate-400">
                        Our most frequently used calculators designed to give
                        you instant insights into your financial future.
                    </p>
                </div>
                <Link
                    className="hidden sm:flex items-center gap-2 text-brand font-bold hover:underline group"
                    href="/tools"
                >
                    View All Tools
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ToolCard
                    title="Mortgage Calculator"
                    description="Estimate monthly payments, interest rates, and see your full 30-year amortization schedule in seconds."
                    icon={Home}
                    badgeText="FREE TOOL"
                    href="/tools/mortgage-calculator"
                />
                <ToolCard
                    title="Auto Loan Estimator"
                    description="Plan your car purchase with interest rate analysis and trade-in value calculations."
                    icon={Banknote}
                    badgeText="MOST POPULAR"
                    href="/tools/auto-loan-estimator"
                />
                <ToolCard
                    title="Compound Interest"
                    description="Visualize how your investments grow over time with the power of compounding interest."
                    icon={TrendingUp}
                    badgeText="ADVANCED"
                    href="/tools/compound-interest-calculator"
                />
            </div>
        </section>
    );
}
