"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    Calendar,
    RotateCcw,
} from "@/components/content-icons";
import { DateShiftInput, shiftDate } from "@workspace/date-time-engines";
import { format } from "date-fns";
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
        <div className="cq-tool">
            <ToolHeader
                title="Date Calculator: Add or Subtract Days"
                intro="Add or subtract calendar days, weeks, months, or years from any specific date to find a future or past date precisely."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="cq-tool-panel">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-cq-text">
                            Time Operations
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
                            <label htmlFor="date-base-date" className="block text-sm font-semibold text-cq-text mb-1.5 border-l-2 border-brand pl-2">
                                Base Date
                            </label>
                            <input
 id="date-base-date"
                                type="date"
                                value={baseDate}
                                onChange={(e) => setBaseDate(e.target.value)}
                                className="cq-tool-input"
                            />
                        </div>

                        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-5">
                            <div className="flex gap-6">
                                <label className="flex items-center gap-3 font-semibold text-cq-text">
                                    <input
                                        type="radio"
                                        value="add"
                                        checked={operation === "add"}
                                        onChange={() => setOperation("add")}
                                        className="w-5 h-5 accent-brand"
                                    />
                                    Add Time
                                </label>
                                <label className="flex items-center gap-3 font-semibold text-cq-text">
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
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-cq-text hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand/10"
                                    >
                                        {days} days
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="date-years" className="block text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-1 pl-1">
                                        Years
                                    </label>
                                    <input
 id="date-years"
                                        type="number"
                                        min="0"
                                        value={shiftYears}
                                        onChange={(e) =>
                                            setShiftYears(e.target.value)
                                        }
                                        className="cq-tool-panel w-full px-4 py-3 focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="date-months" className="block text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-1 pl-1">
                                        Months
                                    </label>
                                    <input
 id="date-months"
                                        type="number"
                                        min="0"
                                        value={shiftMonths}
                                        onChange={(e) =>
                                            setShiftMonths(e.target.value)
                                        }
                                        className="cq-tool-panel w-full px-4 py-3 focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="date-weeks" className="block text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-1 pl-1">
                                        Weeks
                                    </label>
                                    <input
 id="date-weeks"
                                        type="number"
                                        min="0"
                                        value={shiftWeeks}
                                        onChange={(e) =>
                                            setShiftWeeks(e.target.value)
                                        }
                                        className="cq-tool-panel w-full px-4 py-3 focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="date-days" className="block text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-1 pl-1">
                                        Days
                                    </label>
                                    <input
 id="date-days"
                                        type="number"
                                        min="0"
                                        value={shiftDays}
                                        onChange={(e) =>
                                            setShiftDays(e.target.value)
                                        }
                                        className="cq-tool-panel w-full px-4 py-3 focus:ring-2 focus:ring-brand transition-shadow"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Outputs */}
                <div className="cq-tool-result flex flex-col justify-center min-h-100 relative overflow-hidden">
                    <div className="relative z-10 space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-cq-text-muted border-b border-cq-blue/15 pb-4 mb-4">
                                Resulting Date
                            </h2>
                            {resultDate ? (
                                <div className="space-y-2">
                                    <p className="text-sm font-bold tracking-widest uppercase text-cq-text-muted">
                                        {format(resultDate, "EEEE")}
                                    </p>
                                    <p className="text-4xl md:text-5xl font-black tracking-tight leading-none text-balance">
                                        {format(resultDate, "MMMM do, yyyy")}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-cq-text-muted italic font-medium">
                                    Please enter a valid base date.
                                </p>
                            )}
                        </div>

                        {resultDate && (
                            <div className="bg-cq-bg rounded-xl p-4 border border-cq-blue/15 flex items-start gap-4">
                                <div className="p-2 bg-cq-bg rounded-lg shrink-0">
                                    <Calendar className="w-5 h-5 text-cq-text-muted" />
                                </div>
                                <div>
                                    <h3 className="text-cq-text-muted font-bold text-sm mb-1 uppercase tracking-wider">
                                        Operation Context
                                    </h3>
                                    <p className="text-sm text-cq-text-muted font-medium">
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
