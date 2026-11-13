"use client";

import { CheckCircle, Search } from "@/components/content-icons";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function HeroSection() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = () => {
        if (searchQuery.trim()) {
            router.push(`/tools?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 px-6 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-10 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/20 blur-[100px] rounded-full"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand/10 blur-[100px] rounded-full"></div>
            </div>
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-brand/10 text-brand rounded-full">
                    Calculations Made Simple
                </h2>
                <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-[#0d141b] dark:text-white mb-8">
                    Free Online Calculators for{" "}
                    <span className="text-brand">Everyday Decisions</span>
                </h1>
                <p className="text-lg md:text-xl text-[#4c739a] dark:text-slate-400 mb-10 max-w-2xl mx-auto">
                    Access professional-grade calculators for finance, health,
                    and daily utilities designed for accuracy, speed, and ease
                    of use.
                </p>

                {/* Search Bar */}
                <div className="relative max-w-2xl mx-auto">
                    <div className="flex items-center p-2 bg-white dark:bg-slate-800 rounded-xl shadow-2xl shadow-brand/10 border border-[#e7edf3] dark:border-white/5">
                        <div className="pl-4 text-[#4c739a]">
                            <Search className="w-6 h-6" />
                        </div>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="flex-1 border-none focus:ring-0 bg-transparent text-[#0d141b] dark:text-white placeholder:text-[#4c739a]/60 px-4 py-3 text-base outline-none"
                            aria-label="Search financial calculator tools"
                            placeholder="Search for a calculator (e.g., 30-year mortgage)..."
                            type="text"
                            suppressHydrationWarning
                        />
                        <button
                            onClick={handleSearch}
                            className="hidden sm:block px-8 py-3 bg-brand text-white font-bold rounded-lg hover:bg-brand/90 transition-all cursor-pointer"
                        >
                            Find Tool
                        </button>
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-6 text-[#4c739a] text-sm font-medium">
                    <span className="flex items-center gap-1.5">
                        <CheckCircle className="text-brand w-5 h-5" /> No
                        account required
                    </span>
                    <span className="flex items-center gap-1.5">
                        <CheckCircle className="text-brand w-5 h-5" /> Export to
                        PDF/CSV
                    </span>
                    <span className="flex items-center gap-1.5">
                        <CheckCircle className="text-brand w-5 h-5" /> Real-time
                        updates
                    </span>
                </div>
            </div>
        </section>
    );
}
