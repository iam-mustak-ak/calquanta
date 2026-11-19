"use client";

import {
    ArrowLeft,
    Calendar,
    CalendarPlus,
    RotateCcw,
} from "@/components/content-icons";
import { DateShiftInput, shiftDate } from "@workspace/date-time-engines";
import { format } from "date-fns";
import Link from "next/link";
import { useMemo, useState } from "react";

const QUICK_DAY_OFFSETS = [30, 60, 90];

function parseLocalDate(dateStr: string): Date {
    const parts = dateStr.split("-").map(Number);
    const year = parts[0] ?? 0;
    const month = parts[1] ?? 1;
    const day = parts[2] ?? 1;
    return new Date(year, month - 1, day);
}

export function DateCalculator() {
    const [baseDate, setBaseDate] = useState(() =>
        format(new Date(), "yyyy-MM-dd"),
    );
    const [operation, setOperation] = useState<"add" | "subtract">("add");

    const [shiftYears, setShiftYears] = useState("0");
    const [shiftMonths, setShiftMonths] = useState("0");
    const [shiftWeeks, setShiftWeeks] = useState("0");
    const [shiftDays, setShiftDays] = useState("30");

    const resultDate = useMemo(() => {
        if (!baseDate) return null;
        try {
            const dateObj = parseLocalDate(baseDate);
            if (isNaN(dateObj.getTime())) return null;

            const duration: DateShiftInput = {
                years: parseInt(shiftYears) || 0,
                months: parseInt(shiftMonths) || 0,
                weeks: parseInt(shiftWeeks) || 0,
                days: parseInt(shiftDays) || 0,
            };

            return shiftDate(dateObj, duration, operation);
        } catch {
            return null;
        }
    }, [baseDate, operation, shiftYears, shiftMonths, shiftWeeks, shiftDays]);

    const handleClear = () => {
        setBaseDate(format(new Date(), "yyyy-MM-dd"));
        setShiftYears("0");
        setShiftMonths("0");
        setShiftWeeks("0");
        setShiftDays("30");
        setOperation("add");
    };

    const applyDayOffset = (days: number) => {
        setShiftYears("0");
        setShiftMonths("0");
        setShiftWeeks("0");
        setShiftDays(String(days));
    };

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
                        <CalendarPlus className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                        Date Calculator: Add or Subtract Days
                    </h1>
                </div>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Add or subtract calendar days, weeks, months, or years from
                    any specific date to find a future or past date precisely.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="bg-white dark:bg-[#0b131e] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800/60 p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Time Operations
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
                                Base Date
                            </label>
                            <input
                                type="date"
                                value={baseDate}
                                onChange={(e) => setBaseDate(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-5">
                            <div className="flex gap-6">
                                <label className="flex items-center gap-3 font-semibold text-slate-700 dark:text-slate-300">
                                    <input
                                        type="radio"
                                        value="add"
                                        checked={operation === "add"}
                                        onChange={() => setOperation("add")}
                                        className="w-5 h-5 accent-brand"
                                    />
                                    Add Time
                                </label>
                                <label className="flex items-center gap-3 font-semibold text-slate-700 dark:text-slate-300">
                                    <input
                                        type="radio"
                                        value="subtract"
                                        checked={operation === "subtract"}
                                        onChange={() =>
                                            setOperation("subtract")
                                        }
                                        className="w-5 h-5 accent-brand"
                                    />
                                    Subtract Time
                                </label>
                            </div>

                            <div
                                role="group"
                                aria-label="Calendar day shortcuts"
                                className="flex flex-wrap gap-2"
                            >
                                {QUICK_DAY_OFFSETS.map((days) => (
                                    <button
                                        key={days}
                                        type="button"
                                        aria-pressed={
                                            Number(shiftYears) === 0 &&
                                            Number(shiftMonths) === 0 &&
                                            Number(shiftWeeks) === 0 &&
                                            Number(shiftDays) === days
                                        }
                                        onClick={() => applyDayOffset(days)}
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-brand dark:border-slate-700 dark:text-slate-200 aria-pressed:border-brand aria-pressed:bg-brand/10"
                                    >
                                        {days} days
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 pl-1">
                                        Years
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={shiftYears}
                                        onChange={(e) =>
                                            setShiftYears(e.target.value)
                                        }
                                        className="w-full px-4 py-3 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 pl-1">
                                        Months
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={shiftMonths}
                                        onChange={(e) =>
                                            setShiftMonths(e.target.value)
                                        }
                                        className="w-full px-4 py-3 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 pl-1">
                                        Weeks
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={shiftWeeks}
                                        onChange={(e) =>
                                            setShiftWeeks(e.target.value)
                                        }
                                        className="w-full px-4 py-3 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 pl-1">
                                        Days
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={shiftDays}
                                        onChange={(e) =>
                                            setShiftDays(e.target.value)
                                        }
                                        className="w-full px-4 py-3 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Outputs */}
                <div className="bg-brand text-white rounded-2xl shadow-xl p-8 flex flex-col justify-center min-h-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-brand-100 border-b border-brand-400/30 pb-4 mb-4">
                                Resulting Date
                            </h2>
                            {resultDate ? (
                                <div className="space-y-2">
                                    <p className="text-sm font-bold tracking-widest uppercase text-brand-200">
                                        {format(resultDate, "EEEE")}
                                    </p>
                                    <p className="text-4xl md:text-5xl font-black tracking-tight leading-none text-balance">
                                        {format(resultDate, "MMMM do, yyyy")}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-brand-200 italic font-medium">
                                    Please enter a valid base date.
                                </p>
                            )}
                        </div>

                        {resultDate && (
                            <div className="bg-black/10 rounded-xl p-4 border border-white/10 flex items-start gap-4 shadow-inner">
                                <div className="p-2 bg-black/10 rounded-lg shrink-0">
                                    <Calendar className="w-5 h-5 text-brand-100" />
                                </div>
                                <div>
                                    <h4 className="text-brand-100 font-bold text-sm mb-1 uppercase tracking-wider">
                                        Operation Context
                                    </h4>
                                    <p className="text-sm text-brand-50 opacity-90 font-medium">
                                        Starting from{" "}
                                        {format(
                                            parseLocalDate(baseDate),
                                            "MMM do, yyyy",
                                        )}
                                        , we{" "}
                                        {operation === "add"
                                            ? "added"
                                            : "subtracted"}{" "}
                                        exactly{" "}
                                        {[
                                            shiftYears !== "0" && shiftYears
                                                ? `${shiftYears} yr`
                                                : null,
                                            shiftMonths !== "0" && shiftMonths
                                                ? `${shiftMonths} mo`
                                                : null,
                                            shiftWeeks !== "0" && shiftWeeks
                                                ? `${shiftWeeks} wk`
                                                : null,
                                            shiftDays !== "0" && shiftDays
                                                ? `${shiftDays} d`
                                                : null,
                                        ]
                                            .filter(Boolean)
                                            .join(", ") || "0 days"}
                                        . This perfectly accounts for leap years
                                        and irregular month lengths
                                        automatically.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
