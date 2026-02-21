"use client";

import {
    calculateDayOfWeek,
    DayOfWeekResult,
} from "@workspace/date-time-engines";
import { format } from "date-fns";
import { ArrowLeft, CalendarDays, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export function DayOfWeekCalculator() {
    // Wait for hydration to set default to avoid SSR mismatch on new Date()
    const [dateStr, setDateStr] = useState<string>("");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMounted(true);
            setDateStr(format(new Date(), "yyyy-MM-dd"));
        }, 0);
        return () => clearTimeout(timer);
    }, []);

    const result = useMemo<DayOfWeekResult | null>(() => {
        if (!dateStr || !mounted) return null;
        try {
            // Basic validation
            const parsed = new Date(dateStr);
            if (isNaN(parsed.getTime())) return null;

            return calculateDayOfWeek(dateStr);
        } catch {
            return null;
        }
    }, [dateStr, mounted]);

    const handleClear = () => {
        setDateStr(format(new Date(), "yyyy-MM-dd"));
    };

    if (!mounted) {
        return <div className="min-h-screen"></div>; // Prevents SSR flash
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <CalendarDays className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                        Day of the Week Calculator
                    </h1>
                </div>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Find precisely what day of the week any historical or future
                    calendar date falls on, alongside analytical details like
                    the day of the year and leap year status.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white dark:bg-[#0b131e] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800/60 p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Calendar Selection
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-slate-500 hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 border-l-2 border-brand pl-2">
                                Target Date
                            </label>
                            <input
                                type="date"
                                value={dateStr}
                                onChange={(e) => setDateStr(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                            <p className="text-xs text-slate-500 mt-2 font-medium">
                                Scroll through decades quickly, or type the
                                exact year. Dates prior to the Gregorian
                                calendar (1582) may not resolve with historical
                                accuracy.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Output Panel */}
                <div className="bg-brand text-white rounded-2xl shadow-xl p-8 flex flex-col justify-center min-h-[400px] relative overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent pointer-events-none"></div>
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-brand-100 border-b border-brand-400/30 pb-4 mb-6">
                            Date Analytics
                        </h2>

                        {result ? (
                            <div className="space-y-8">
                                <div className="text-center md:text-left space-y-1">
                                    <div className="text-sm font-bold tracking-widest uppercase text-brand-200">
                                        {result.formatted} is a
                                    </div>
                                    <div className="text-5xl md:text-6xl font-black tracking-tight leading-none">
                                        {result.dayOfWeek}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-8">
                                    <div className="bg-black/10 rounded-xl border border-white/5 p-4 text-center md:text-left">
                                        <div className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-1">
                                            Day of Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.dayOfYear}
                                        </div>
                                        <div className="text-xs text-brand-100/70 mt-1">
                                            Out of{" "}
                                            {result.isLeapYear ? "366" : "365"}{" "}
                                            days
                                        </div>
                                    </div>

                                    <div className="bg-black/10 rounded-xl border border-white/5 p-4 text-center md:text-left">
                                        <div className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-1">
                                            Week of Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.weekOfYear}
                                        </div>
                                        <div className="text-xs text-brand-100/70 mt-1">
                                            Approximately
                                        </div>
                                    </div>

                                    <div className="bg-black/10 rounded-xl border border-white/5 p-4 text-center md:text-left">
                                        <div className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-1">
                                            Leap Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.isLeapYear ? "Yes" : "No"}
                                        </div>
                                        <div className="text-xs text-brand-100/70 mt-1">
                                            {result.isLeapYear
                                                ? "February has 29 days"
                                                : "February has 28 days"}
                                        </div>
                                    </div>

                                    <div className="bg-black/10 rounded-xl border border-white/5 p-4 text-center md:text-left">
                                        <div className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-1">
                                            Days Remaining
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.daysRemainingInYear}
                                        </div>
                                        <div className="text-xs text-brand-100/70 mt-1">
                                            Until end of year
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-brand-200 italic font-medium">
                                Awaiting valid date input.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
