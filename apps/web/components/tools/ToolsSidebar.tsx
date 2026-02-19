import { toolsData } from "@/data/tools";
import { cn } from "@workspace/ui/lib/utils";
import {
    Clock,
    Cpu,
    Filter,
    Grid,
    HeartPulse,
    Menu,
    TrendingUp,
    X,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface ToolsSidebarProps {
    onCategorySelect?: (category: string) => void;
    activeCategory?: string;
}

export function ToolsSidebar({
    onCategorySelect,
    activeCategory = "All",
}: ToolsSidebarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            Science: getCount("Science"),
            Technology: getCount("Technology"),
        };
    }, []);

    // Close menu when resizing to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsMenuOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleCategoryClick = (category: string) => (e: React.MouseEvent) => {
        if (onCategorySelect) {
            e.preventDefault();
            onCategorySelect(category);
            setIsMenuOpen(false); // Close menu on select
        }
    };

    const getLinkClass = (category: string) => {
        const isActive = activeCategory === category;
        return cn(
            "group flex items-center justify-between px-3 py-2.5 rounded-xl transition-all",
            isActive
                ? "bg-brand text-white font-bold shadow-lg shadow-brand/20 scale-[1.02]"
                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium",
        );
    };

    const getBadgeClass = (category: string) => {
        const isActive = activeCategory === category;
        return cn(
            "text-[10px] px-2 py-0.5 rounded-full",
            isActive
                ? "bg-white/20 text-white"
                : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400",
        );
    };

    return (
        <>
            {/* Mobile Toggle Button */}
            <div className="md:hidden sticky top-[72px] z-40 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 px-6 py-3 -mx-6 mb-6">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center justify-between w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white font-bold text-sm transition-all active:scale-95"
                >
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-brand" />
                        <span>Filter by Sector: {activeCategory}</span>
                    </div>
                    {isMenuOpen ? (
                        <X className="w-5 h-5" />
                    ) : (
                        <Menu className="w-5 h-5 text-brand" />
                    )}
                </button>
            </div>

            {/* Sidebar Content */}
            <aside
                className={cn(
                    "w-full md:w-64 shrink-0 transition-all duration-300 ease-in-out overflow-hidden md:overflow-visible",
                    "md:sticky md:top-24 md:h-fit",
                    isMenuOpen
                        ? "max-h-[1000px] mb-8 opacity-100 mt-2"
                        : "max-h-0 md:max-h-none opacity-0 md:opacity-100",
                )}
            >
                <div className="space-y-8 md:max-h-[calc(100vh-8rem)] md:overflow-y-auto md:pr-4 scrollbar-thin">
                    <div className="bg-white dark:bg-slate-900 md:bg-transparent rounded-2xl p-6 md:p-0 border border-slate-200 dark:border-slate-800 md:border-none shadow-xl md:shadow-none">
                        <div>
                            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-5 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                                Sectors
                            </h2>
                            <nav className="space-y-2">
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
                                    href="/tools?sector=finance"
                                    onClick={handleCategoryClick(
                                        "Personal Finance",
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <TrendingUp className="w-5 h-5" />
                                        <span>Finance</span>
                                    </div>
                                    <span
                                        className={getBadgeClass(
                                            "Personal Finance",
                                        )}
                                    >
                                        {counts["Personal Finance"]}
                                    </span>
                                </Link>
                                <Link
                                    className={getLinkClass("Health & Fitness")}
                                    href="/tools?sector=health"
                                    onClick={handleCategoryClick(
                                        "Health & Fitness",
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <HeartPulse className="w-5 h-5" />
                                        <span>Health</span>
                                    </div>
                                    <span
                                        className={getBadgeClass(
                                            "Health & Fitness",
                                        )}
                                    >
                                        {counts["Health & Fitness"]}
                                    </span>
                                </Link>
                                <Link
                                    className={getLinkClass("Date & Time")}
                                    href="/tools?sector=time"
                                    onClick={handleCategoryClick("Date & Time")}
                                >
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5" />
                                        <span>Date & Time</span>
                                    </div>
                                    <span
                                        className={getBadgeClass("Date & Time")}
                                    >
                                        {counts["Date & Time"]}
                                    </span>
                                </Link>
                                <Link
                                    className={getLinkClass("Science")}
                                    href="/tools?sector=science"
                                    onClick={handleCategoryClick("Science")}
                                >
                                    <div className="flex items-center gap-3">
                                        <Zap className="w-5 h-5" />
                                        <span>Science</span>
                                    </div>
                                    <span className={getBadgeClass("Science")}>
                                        {counts["Science"]}
                                    </span>
                                </Link>
                                <Link
                                    className={getLinkClass("Technology")}
                                    href="/tools?sector=tech"
                                    onClick={handleCategoryClick("Technology")}
                                >
                                    <div className="flex items-center gap-3">
                                        <Cpu className="w-5 h-5" />
                                        <span>Technology</span>
                                    </div>
                                    <span
                                        className={getBadgeClass("Technology")}
                                    >
                                        {counts["Technology"]}
                                    </span>
                                </Link>
                            </nav>
                        </div>

                        <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-8">
                            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-5 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Quick Filters
                            </h2>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        className="w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand"
                                        type="checkbox"
                                    />
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-brand transition-colors">
                                        Most Popular
                                    </span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        className="w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand"
                                        type="checkbox"
                                    />
                                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-brand transition-colors">
                                        Recently Added
                                    </span>
                                </label>
                            </div>
                        </div>

                        <div className="mt-8 pt-8">
                            <div className="p-5 bg-linear-to-br from-brand to-blue-700 rounded-2xl text-white shadow-lg shadow-brand/20 overflow-hidden relative group">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700" />
                                <p className="text-sm font-black mb-1 relative">
                                    Need a custom tool?
                                </p>
                                <p className="text-[11px] opacity-80 mb-4 font-medium relative leading-relaxed">
                                    Suggest a calculator and we&apos;ll build it
                                    for you.
                                </p>
                                <button className="w-full py-2.5 bg-white text-brand text-[11px] font-black rounded-xl hover:bg-slate-50 transition-all cursor-pointer relative shadow-sm">
                                    Request Feature
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
