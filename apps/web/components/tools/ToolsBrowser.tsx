"use client";

import { ToolCard } from "@/components/tools/ToolCard";
import { ToolsSidebar } from "@/components/tools/ToolsSidebar";
import { ToolDomain, toolsData } from "@/data/tools";
import {
    Clock,
    Cpu,
    HeartPulse,
    Home,
    LucideIcon,
    Receipt,
    Search,
    TrendingUp,
    Wallet,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Fragment } from "react";

export function ToolsBrowser() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const searchTerm = searchParams.get("q") || "";
    const searchDomain = searchParams.get("domain") || "All";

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

    const handleDomainSelect = (domain: string) => {
        updateFilters("domain", domain);
    };

    const filteredTools = toolsData.filter((tool) => {
        const matchesSearch =
            tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDomain =
            searchDomain === "All" || tool.domain === searchDomain;

        return matchesSearch && matchesDomain;
    });

    // Valid domains from data
    const allDomains: ToolDomain[] = [
        "Personal Finance",
        "Health & Fitness",
        "Date & Time",
        "Technology",
    ];

    const renderFinanceSection = (tools: typeof toolsData) => {
        const loans = tools.filter((t) =>
            ["Loan", "Analysis"].includes(t.category),
        );
        const investments = tools.filter((t) =>
            ["Growth", "Retirement", "Stock"].includes(t.category),
        );
        const savings = tools.filter((t) => ["Safety"].includes(t.category));
        const taxes = tools.filter((t) => ["Tax"].includes(t.category));

        return (
            <div className="space-y-12">
                {[
                    {
                        title: "Tax Calculators",
                        icon: Receipt,
                        items: taxes,
                    },
                    {
                        title: "Loan Calculators",
                        icon: Home,
                        items: loans,
                    },
                    {
                        title: "Investment Strategies",
                        icon: TrendingUp,
                        items: investments,
                    },
                    {
                        title: "Savings & Budget",
                        icon: Wallet,
                        items: savings,
                    },
                ].map((section, idx) => {
                    if (section.items.length === 0) return null;
                    return (
                        <div key={idx} className="category-block">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                                <section.icon className="text-brand w-6 h-6" />
                                <h2 className="text-xl font-bold">
                                    {section.title}
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {section.items.map((tool, tIdx) => (
                                    <ToolCard
                                        key={tIdx}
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
                    );
                })}
            </div>
        );
    };

    const renderGenericSection = (
        title: string,
        Icon: LucideIcon | null,
        tools: typeof toolsData,
    ) => {
        if (tools.length === 0) return null;
        return (
            <div className="category-block mb-12">
                <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                    {Icon && <Icon className="text-brand w-6 h-6" />}
                    <h2 className="text-xl font-bold">{title}</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {tools.map((tool, idx) => (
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
        );
    };

    return (
        <div className="flex-1 max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8 w-full">
            <div className="shrink-0">
                <ToolsSidebar
                    activeCategory={searchDomain}
                    onCategorySelect={handleDomainSelect}
                />
            </div>
            <section className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-[#0d141b] dark:text-white">
                            Universal Tools Directory
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Explore our suite of professional calculators for
                            finance, health, and more.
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
                            value={searchDomain}
                            onChange={(e) => handleDomainSelect(e.target.value)}
                        >
                            <option value="All">All Domains</option>
                            {allDomains.map((d) => (
                                <option key={d} value={d}>
                                    {d}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="space-y-12">
                    {allDomains.map((domain) => {
                        // If a specific domain is selected, only render that one
                        if (searchDomain !== "All" && searchDomain !== domain) {
                            return null;
                        }

                        const domainTools = filteredTools.filter(
                            (t) => t.domain === domain,
                        );

                        if (domainTools.length === 0) return null;

                        // Special handling for Finance to keep sub-categories
                        if (domain === "Personal Finance") {
                            return (
                                <Fragment key={domain}>
                                    {renderFinanceSection(domainTools)}
                                </Fragment>
                            );
                        }

                        // Generic handling for others
                        let icon = null;
                        if (domain === "Health & Fitness") icon = HeartPulse;
                        if (domain === "Date & Time") icon = Clock;
                        if (domain === "Technology") icon = Cpu;

                        return (
                            <Fragment key={domain}>
                                {renderGenericSection(
                                    domain,
                                    icon,
                                    domainTools,
                                )}
                            </Fragment>
                        );
                    })}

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
