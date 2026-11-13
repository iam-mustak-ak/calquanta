"use client";

import {
    calculateDateDuration,
    type DateDuration,
} from "@workspace/date-time-engines";
import { ArrowLeft, Calendar, CalendarClock, Copy } from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

function parseLocalDate(dateStr: string): Date {
    const parts = dateStr.split("-").map(Number);
    const year = parts[0] ?? 0;
    const month = parts[1] ?? 1;
    const day = parts[2] ?? 1;
    return new Date(year, month - 1, day);
}

export function DateDurationCalculator() {
    const today = new Date().toISOString().split("T")[0];

    const [dates, setDates] = useState({
        startDate: today,
        endDate: today,
        includeEndDate: false,
    });

    const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

    const result = useMemo<DateDuration | null>(() => {
        if (!dates.startDate || !dates.endDate) return null;
        try {
            return calculateDateDuration(
                parseLocalDate(dates.startDate),
                parseLocalDate(dates.endDate),
                dates.includeEndDate,
            );
        } catch (e) {
            return null;
        }
    }, [dates]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel("copied");
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    const formatResultString = (res: DateDuration) => {
        const parts = [];
        if (res.years > 0)
            parts.push(`${res.years} year${res.years > 1 ? "s" : ""}`);
        if (res.months > 0)
            parts.push(`${res.months} month${res.months > 1 ? "s" : ""}`);
        if (res.weeks > 0)
            parts.push(`${res.weeks} week${res.weeks > 1 ? "s" : ""}`);
        if (res.days > 0)
            parts.push(`${res.days} day${res.days > 1 ? "s" : ""}`);

        if (parts.length === 0) return "Same day";
        return parts.join(", ");
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                    Days Between Dates Calculator
                </h1>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                    Calculate the exact time difference between two dates in
                    years, months, weeks, and days.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Inputs */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-brand" />
                            Select Dates
                        </h2>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    Start Date
                                </label>
                                <input
                                    type="date"
                                    value={dates.startDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            startDate: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    End Date
                                </label>
                                <input
                                    type="date"
                                    value={dates.endDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            endDate: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                />
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                                <input
                                    type="checkbox"
                                    id="includeEndDate"
                                    checked={dates.includeEndDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            includeEndDate: e.target.checked,
                                        }))
                                    }
                                    className="w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand cursor-pointer"
                                />
                                <label
                                    htmlFor="includeEndDate"
                                    className="text-sm font-medium text-slate-600 dark:text-slate-400 cursor-pointer"
                                >
                                    Include end date (+1 day)
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <CalendarClock className="w-6 h-6 text-brand" />
                                Duration Result
                            </h2>
                            {result && (
                                <button
                                    onClick={() =>
                                        copyToClipboard(
                                            formatResultString(result),
                                        )
                                    }
                                    className="text-brand hover:text-brand/80 flex items-center gap-1.5 text-xs font-bold bg-brand/5 px-3 py-1.5 rounded-full transition-colors"
                                >
                                    {copiedLabel ? (
                                        "Copied!"
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />{" "}
                                            Copy Result
                                        </>
                                    )}
                                </button>
                            )}
                        </div>

                        {result ? (
                            <div className="space-y-8">
                                {/* Primary Display */}
                                <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-center">
                                    <div className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2 wrap-break-word">
                                        {formatResultString(result)}
                                    </div>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        is the difference between the two dates
                                    </p>
                                </div>

                                {/* Secondary Stats */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-center shadow-xs">
                                        <div className="text-2xl font-bold text-brand mb-1">
                                            {result.totalDays.toLocaleString()}
                                        </div>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                            Total Days
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-center shadow-xs">
                                        <div className="text-2xl font-bold text-brand mb-1">
                                            {result.totalWeeks.toLocaleString()}
                                        </div>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                            Total Weeks
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-center shadow-xs">
                                        <div className="text-2xl font-bold text-brand mb-1">
                                            {result.totalMonths.toLocaleString()}
                                        </div>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                            Total Months
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-slate-400 italic">
                                <CalendarClock className="w-12 h-12 mb-4 opacity-20" />
                                <p>Select both dates to see the duration.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
