import { Grid, Home, PiggyBank, Receipt, TrendingUp } from "lucide-react";
import Link from "next/link";

export function ToolsSidebar() {
    return (
        <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                        Categories
                    </h2>
                    <nav className="space-y-1">
                        <Link
                            className="group flex items-center justify-between px-3 py-2 bg-brand/10 text-brand rounded-lg font-semibold transition-all"
                            href="/tools"
                        >
                            <div className="flex items-center gap-3">
                                <Grid className="w-5 h-5" />
                                <span>All Tools</span>
                            </div>
                            <span className="text-xs bg-brand/20 px-2 py-0.5 rounded-full">
                                24
                            </span>
                        </Link>
                        <Link
                            className="group flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 transition-all"
                            href="#"
                        >
                            <div className="flex items-center gap-3">
                                <Home className="w-5 h-5" />
                                <span>Loans</span>
                            </div>
                            <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                                8
                            </span>
                        </Link>
                        <Link
                            className="group flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 transition-all"
                            href="#"
                        >
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-5 h-5" />
                                <span>Investments</span>
                            </div>
                            <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                                6
                            </span>
                        </Link>
                        <Link
                            className="group flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 transition-all"
                            href="#"
                        >
                            <div className="flex items-center gap-3">
                                <PiggyBank className="w-5 h-5" />
                                <span>Savings</span>
                            </div>
                            <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                                5
                            </span>
                        </Link>
                        <Link
                            className="group flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 transition-all"
                            href="#"
                        >
                            <div className="flex items-center gap-3">
                                <Receipt className="w-5 h-5" />
                                <span>Taxes</span>
                            </div>
                            <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                                5
                            </span>
                        </Link>
                    </nav>
                </div>
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                        Quick Filters
                    </h2>
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                className="rounded border-slate-300 text-brand focus:ring-brand"
                                type="checkbox"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-brand transition-colors">
                                Most Popular
                            </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                className="rounded border-slate-300 text-brand focus:ring-brand"
                                type="checkbox"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-brand transition-colors">
                                Recently Added
                            </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                className="rounded border-slate-300 text-brand focus:ring-brand"
                                type="checkbox"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-brand transition-colors">
                                Favorites
                            </span>
                        </label>
                    </div>
                </div>
                <div className="p-4 bg-linear-to-br from-brand to-blue-700 rounded-xl text-white">
                    <p className="text-sm font-bold mb-1">
                        Need a custom tool?
                    </p>
                    <p className="text-xs opacity-80 mb-3">
                        Suggest a calculator and we&apos;ll build it for you.
                    </p>
                    <button className="w-full py-2 bg-white text-brand text-xs font-bold rounded-lg hover:bg-opacity-90 transition-all cursor-pointer">
                        Request Feature
                    </button>
                </div>
            </div>
        </aside>
    );
}
