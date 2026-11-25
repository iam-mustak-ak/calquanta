"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    calculateDayOfWeek,
    DayOfWeekResult,
} from "@workspace/date-time-engines";
import { format } from "date-fns";
import { RotateCcw } from "@/components/content-icons";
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

    return (
        <div className="cq-tool">
            <ToolHeader
                title="Day of the Week Calculator"
                intro="Find precisely what day of the week any historical or future calendar date falls on, alongside analytical details like the day of the year and leap year status."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="cq-tool-panel">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-cq-text">
                            Calendar Selection
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-cq-text-muted hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label htmlFor="day-of-week-target-date" className="block text-sm font-semibold text-cq-text mb-1.5 border-l-2 border-brand pl-2">
                                Target Date
                            </label>
                            <input
 id="day-of-week-target-date"
                                type="date"
                                value={dateStr}
                                onChange={(e) => setDateStr(e.target.value)}
                                className="cq-tool-input"
                            />
                            <p className="text-xs text-cq-text-muted mt-2 font-medium">
                                Scroll through decades quickly, or type the
                                exact year. Dates prior to the Gregorian
                                calendar (1582) may not resolve with historical
                                accuracy.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Output Panel */}
                <div className="cq-tool-result flex flex-col justify-center min-h-[400px] relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-cq-text-muted border-b border-cq-blue/15 pb-4 mb-6">
                            Date Analytics
                        </h2>

                        {result ? (
                            <div className="space-y-8">
                                <div className="text-center md:text-left space-y-1">
                                    <div className="text-sm font-bold tracking-widest uppercase text-cq-text-muted">
                                        {result.formatted} is a
                                    </div>
                                    <div className="text-5xl md:text-6xl font-black tracking-tight leading-none">
                                        {result.dayOfWeek}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-8">
                                    <div className="bg-cq-bg rounded-xl border border-cq-blue/15 p-4 text-center md:text-left">
                                        <div className="text-cq-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                                            Day of Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.dayOfYear}
                                        </div>
                                        <div className="text-xs text-cq-text-muted mt-1">
                                            Out of{" "}
                                            {result.isLeapYear ? "366" : "365"}{" "}
                                            days
                                        </div>
                                    </div>

                                    <div className="bg-cq-bg rounded-xl border border-cq-blue/15 p-4 text-center md:text-left">
                                        <div className="text-cq-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                                            Week of Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.weekOfYear}
                                        </div>
                                        <div className="text-xs text-cq-text-muted mt-1">
                                            Approximately
                                        </div>
                                    </div>

                                    <div className="bg-cq-bg rounded-xl border border-cq-blue/15 p-4 text-center md:text-left">
                                        <div className="text-cq-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                                            Leap Year
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.isLeapYear ? "Yes" : "No"}
                                        </div>
                                        <div className="text-xs text-cq-text-muted mt-1">
                                            {result.isLeapYear
                                                ? "February has 29 days"
                                                : "February has 28 days"}
                                        </div>
                                    </div>

                                    <div className="bg-cq-bg rounded-xl border border-cq-blue/15 p-4 text-center md:text-left">
                                        <div className="text-cq-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                                            Days Remaining
                                        </div>
                                        <div className="text-2xl font-black">
                                            {result.daysRemainingInYear}
                                        </div>
                                        <div className="text-xs text-cq-text-muted mt-1">
                                            Until end of year
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-cq-text-muted italic font-medium">
                                Awaiting valid date input.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
