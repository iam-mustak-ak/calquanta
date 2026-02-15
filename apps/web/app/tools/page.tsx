import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ToolCard } from "@/components/tools/ToolCard";
import { ToolsSidebar } from "@/components/tools/ToolsSidebar";
import {
    Car,
    Download,
    Home,
    LineChart,
    Search,
    ShieldAlert,
    TableProperties,
    TrendingUp,
    Wallet,
} from "lucide-react";

export default function ToolsPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />

            {/* Search Bar - Mobile optimized placement could be discussed but following layout generally */}
            <nav className="sticky top-[73px] z-40 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-brand/10 dark:border-brand/20 py-4 px-6 lg:px-20 hidden md:block">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold tracking-tight bg-linear-to-r from-brand to-blue-600 bg-clip-text text-transparent">
                            FinCalc Directory
                        </span>
                    </div>
                    <div className="flex-1 max-w-md mx-8 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-brand/50 text-sm outline-none"
                            placeholder="Search for calculators..."
                            type="text"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-slate-500 hover:text-brand transition-colors flex items-center gap-1 text-sm font-medium">
                            <span className="hidden sm:inline">
                                Recently Used
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            <main className="flex-1 max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8 w-full">
                <ToolsSidebar />

                <section className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-extrabold text-[#0d141b] dark:text-white">
                                Financial Directory
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">
                                Explore our suite of SEO-optimized financial
                                calculators.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                <Download className="w-4 h-4" />
                                Export PDF
                            </button>
                            <select className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium bg-white dark:bg-slate-900 focus:ring-brand outline-none">
                                <option>Sort by: Default</option>
                                <option>Newest first</option>
                                <option>Most Used</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-12">
                        {/* Category: Loans */}
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <Home className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Loan Calculators
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                <ToolCard
                                    title="Mortgage Calculator"
                                    description="Calculate your monthly payments, interest, and payoff date for your home loan."
                                    icon={Home}
                                    category="Loan"
                                    href="/tools/mortgage-calculator"
                                />
                                <ToolCard
                                    title="Auto Loan Estimator"
                                    description="Plan your car purchase with breakdown of interest rates and trade-in values."
                                    icon={Car}
                                    category="Loan"
                                    href="#"
                                />
                                <ToolCard
                                    title="Amortization Schedule"
                                    description="Visualize your loan repayment timeline and see how much you pay in interest."
                                    icon={TableProperties}
                                    category="Analysis"
                                    href="#"
                                />
                            </div>
                        </div>

                        {/* Category: Investments */}
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <TrendingUp className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Investment Strategies
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                <ToolCard
                                    title="Compound Interest"
                                    description="See how your money grows over time with the power of compounding interest."
                                    icon={LineChart}
                                    category="Growth"
                                    href="#"
                                />
                                <ToolCard
                                    title="401k Retirement Planner"
                                    description="Project your retirement nest egg based on current contributions and market returns."
                                    icon={Wallet}
                                    category="Retirement"
                                    href="#"
                                    rating={true}
                                />
                                <ToolCard
                                    title="Stock Profit Calculator"
                                    description="Calculate gains or losses on stock trades after accounting for broker commissions."
                                    icon={TrendingUp}
                                    category="Stock"
                                    href="#"
                                />
                            </div>
                        </div>

                        {/* Category: Savings */}
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <Wallet className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Savings & Budget
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                <ToolCard
                                    title="Emergency Fund Calc"
                                    description="Find out exactly how much you need to save to cover 3-6 months of expenses."
                                    icon={ShieldAlert}
                                    category="Safety"
                                    href="#"
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
