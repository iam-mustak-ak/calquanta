import { toolsData } from "@/data/tools";
import { cn } from "@workspace/ui/lib/utils";
import { Clock, Cpu, Grid, HeartPulse, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

interface ToolsSidebarProps {
    onCategorySelect?: (category: string) => void;
    activeCategory?: string;
}

export function ToolsSidebar({
    onCategorySelect,
    activeCategory = "All",
}: ToolsSidebarProps) {
    const counts = useMemo(() => {
        const getCount = (domain: string) => {
            if (domain === "All") return toolsData.length;
            return toolsData.filter((t) => t.domain === domain).length;
        };

        return {
            All: getCount("All"),
            "Personal Finance": getCount("Personal Finance"),
            "Health & Fitness": getCount("Health & Fitness"),
            "Date & Time": getCount("Date & Time"),
            Technology: getCount("Technology"),
        };
    }, []);

    const handleCategoryClick = (category: string) => (e: React.MouseEvent) => {
        if (onCategorySelect) {
            e.preventDefault();
            onCategorySelect(category);
        }
    };

    const getLinkClass = (category: string) => {
        const isActive = activeCategory === category;
        return cn(
            "group flex items-center justify-between px-3 py-2 rounded-lg transition-all",
            isActive
                ? "bg-brand/10 text-brand font-semibold"
                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400",
        );
    };

    const getBadgeClass = (category: string) => {
        const isActive = activeCategory === category;
        return cn(
            "text-xs px-2 py-0.5 rounded-full",
            isActive ? "bg-brand/20" : "bg-slate-200 dark:bg-slate-700",
        );
    };

    return (
        <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                        Domains
                    </h2>
                    <nav className="space-y-1">
                        <Link
                            className={getLinkClass("All")}
                            href="/tools"
                            onClick={handleCategoryClick("All")}
                        >
                            <div className="flex items-center gap-3">
                                <Grid className="w-5 h-5" />
                                <span>All Tools</span>
                            </div>
                            <span className={getBadgeClass("All")}>
                                {counts.All}
                            </span>
                        </Link>
                        <Link
                            className={getLinkClass("Personal Finance")}
                            href="#"
                            onClick={handleCategoryClick("Personal Finance")}
                        >
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-5 h-5" />
                                <span>Finance</span>
                            </div>
                            <span className={getBadgeClass("Personal Finance")}>
                                {counts["Personal Finance"]}
                            </span>
                        </Link>
                        <Link
                            className={getLinkClass("Health & Fitness")}
                            href="#"
                            onClick={handleCategoryClick("Health & Fitness")}
                        >
                            <div className="flex items-center gap-3">
                                <HeartPulse className="w-5 h-5" />
                                <span>Health</span>
                            </div>
                            <span className={getBadgeClass("Health & Fitness")}>
                                {counts["Health & Fitness"]}
                            </span>
                        </Link>
                        <Link
                            className={getLinkClass("Date & Time")}
                            href="#"
                            onClick={handleCategoryClick("Date & Time")}
                        >
                            <div className="flex items-center gap-3">
                                <Clock className="w-5 h-5" />
                                <span>Date & Time</span>
                            </div>
                            <span className={getBadgeClass("Date & Time")}>
                                {counts["Date & Time"]}
                            </span>
                        </Link>
                        <Link
                            className={getLinkClass("Technology")}
                            href="#"
                            onClick={handleCategoryClick("Technology")}
                        >
                            <div className="flex items-center gap-3">
                                <Cpu className="w-5 h-5" />
                                <span>Technology</span>
                            </div>
                            <span className={getBadgeClass("Technology")}>
                                {counts["Technology"]}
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
