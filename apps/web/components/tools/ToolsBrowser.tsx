"use client";

import { ToolCard } from "@/components/tools/ToolCard";
import { ToolsSidebar } from "@/components/tools/ToolsSidebar";
import { toolsData } from "@/data/tools";
import { Home, Receipt, Search, TrendingUp, Wallet } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function ToolsBrowser() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const searchTerm = searchParams.get("q") || "";
    const searchCategory = searchParams.get("category") || "All";

    const updateFilters = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value && value !== "All") {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        // Reset page if needed, but here we just filter list
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleSearch = (term: string) => {
        updateFilters("q", term);
    };

    const handleCategorySelect = (category: string) => {
        updateFilters("category", category);
    };

    const filteredTools = toolsData.filter((tool) => {
        const matchesSearch =
            tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchTerm.toLowerCase());
        const toolCategories: Record<string, string[]> = {
            Loan: ["Loan", "Analysis"],
            Growth: ["Growth", "Retirement", "Stock"],
            Safety: ["Safety"],
            Tax: ["Tax"],
        };

        const matchesCategory =
            searchCategory === "All" ||
            (toolCategories[searchCategory]
                ? toolCategories[searchCategory].includes(tool.category)
                : tool.category === searchCategory);

        return matchesSearch && matchesCategory;
    });

    const loans = filteredTools.filter((t) =>
        ["Loan", "Analysis"].includes(t.category),
    );
    const investments = filteredTools.filter((t) =>
        ["Growth", "Retirement", "Stock"].includes(t.category),
    );
    const savings = filteredTools.filter((t) =>
        ["Safety"].includes(t.category),
    );
    const taxes = filteredTools.filter((t) => ["Tax"].includes(t.category));

    return (
        <div className="flex-1 max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8 w-full">
            <div className="shrink-0">
                <ToolsSidebar
                    activeCategory={searchCategory}
                    onCategorySelect={handleCategorySelect}
                />
            </div>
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
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand outline-none w-64 transition-all"
                            />
                        </div>
                        <select
                            className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium bg-white dark:bg-slate-900 focus:ring-brand outline-none"
                            value={searchCategory}
                            onChange={(e) =>
                                handleCategorySelect(e.target.value)
                            }
                        >
                            <option value="All">All Categories</option>
                            <option value="Loan">Loans</option>
                            <option value="Growth">Growth</option>
                            <option value="Retirement">Retirement</option>
                            <option value="Safety">Safety</option>
                            <option value="Tax">Taxes</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-12">
                    {/* Category: Taxes */}
                    {taxes.length > 0 && (
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <Receipt className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Tax Calculators
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {taxes.map((tool, idx) => (
                                    <ToolCard
                                        key={idx}
                                        title={tool.title}
                                        description={tool.description}
                                        icon={tool.icon}
                                        category={tool.category}
                                        href={tool.href}
                                        rating={tool.rating}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Category: Loans */}
                    {loans.length > 0 && (
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <Home className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Loan Calculators
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {loans.map((tool, idx) => (
                                    <ToolCard
                                        key={idx}
                                        title={tool.title}
                                        description={tool.description}
                                        icon={tool.icon}
                                        category={tool.category}
                                        href={tool.href}
                                        rating={tool.rating}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Category: Investments */}
                    {investments.length > 0 && (
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <TrendingUp className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Investment Strategies
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {investments.map((tool, idx) => (
                                    <ToolCard
                                        key={idx}
                                        title={tool.title}
                                        description={tool.description}
                                        icon={tool.icon}
                                        category={tool.category}
                                        href={tool.href}
                                        rating={tool.rating}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Category: Savings */}
                    {savings.length > 0 && (
                        <div className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <Wallet className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    Savings & Budget
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {savings.map((tool, idx) => (
                                    <ToolCard
                                        key={idx}
                                        title={tool.title}
                                        description={tool.description}
                                        icon={tool.icon}
                                        category={tool.category}
                                        href={tool.href}
                                        rating={tool.rating}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {filteredTools.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-slate-500">
                                No tools found matching your search.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
