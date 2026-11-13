"use client";

import {
    calculateTimeDifference,
    parseClockTime,
    shiftTime,
    TimeDuration,
} from "@workspace/date-time-engines";
import { ArrowLeft, Clock, History, RotateCcw } from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

type Mode = "difference" | "shift";

export function TimeCalculator() {
    const [mode, setMode] = useState<Mode>("difference");

    // Difference Mode State
    const [startTime, setStartTime] = useState("08:00 AM");
    const [endTime, setEndTime] = useState("05:00 PM");

    // Shift Mode State
    const [baseTime, setBaseTime] = useState("12:00 PM");
    const [shiftOperation, setShiftOperation] = useState<"add" | "subtract">(
        "add",
    );
    const [shiftHours, setShiftHours] = useState("5");
    const [shiftMinutes, setShiftMinutes] = useState("30");

    const differenceResult = useMemo(() => {
        if (mode !== "difference") return null;
        if (!startTime || !endTime) return null;
        try {
            const start = parseClockTime(startTime);
            const end = parseClockTime(endTime);
            return calculateTimeDifference(start, end);
        } catch {
            return null;
        }
    }, [mode, startTime, endTime]);

    const shiftResult = useMemo(() => {
        if (mode !== "shift") return null;
        if (!baseTime) return null;
        try {
            const base = parseClockTime(baseTime);
            const h = parseInt(shiftHours) || 0;
            const m = parseInt(shiftMinutes) || 0;
            const duration: TimeDuration = {
                isNegative: false,
                hours: h,
                minutes: m,
                seconds: 0,
                totalSeconds: h * 3600 + m * 60,
            };
            return shiftTime(base, duration, shiftOperation);
        } catch {
            return null;
        }
    }, [mode, baseTime, shiftHours, shiftMinutes, shiftOperation]);

    const handleClear = () => {
        setStartTime("08:00 AM");
        setEndTime("05:00 PM");
        setBaseTime("12:00 PM");
        setShiftHours("5");
        setShiftMinutes("30");
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <Clock className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                        Time Duration Calculator
                    </h1>
                </div>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Calculate the exact duration between two times, or add and
                    subtract hours and minutes from a specific starting time.
                </p>
            </header>

            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setMode("difference")}
                    className={`px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 ${
                        mode === "difference"
                            ? "bg-brand text-white shadow-md"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                >
                    <History className="w-4 h-4" /> Time Difference
                </button>
                <button
                    onClick={() => setMode("shift")}
                    className={`px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 ${
                        mode === "shift"
                            ? "bg-brand text-white shadow-md"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                >
                    <Clock className="w-4 h-4" /> Add / Subtract Time
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white dark:bg-[#0b131e] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800/60 p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Time Inputs
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-slate-500 hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    {mode === "difference" ? (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    Start Time (e.g. 08:30 AM or 14:00)
                                </label>
                                <input
                                    type="text"
                                    value={startTime}
                                    onChange={(e) =>
                                        setStartTime(e.target.value)
                                    }
                                    placeholder="08:00 AM"
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    End Time (e.g. 05:00 PM or 17:00)
                                </label>
                                <input
                                    type="text"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    placeholder="05:00 PM"
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    Start Time (e.g. 12:00 PM)
                                </label>
                                <input
                                    type="text"
                                    value={baseTime}
                                    onChange={(e) =>
                                        setBaseTime(e.target.value)
                                    }
                                    placeholder="12:00 PM"
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                                />
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 font-semibold">
                                        <input
                                            type="radio"
                                            value="add"
                                            checked={shiftOperation === "add"}
                                            onChange={() =>
                                                setShiftOperation("add")
                                            }
                                            className="accent-brand"
                                        />
                                        Add
                                    </label>
                                    <label className="flex items-center gap-2 font-semibold">
                                        <input
                                            type="radio"
                                            value="subtract"
                                            checked={
                                                shiftOperation === "subtract"
                                            }
                                            onChange={() =>
                                                setShiftOperation("subtract")
                                            }
                                            className="accent-brand"
                                        />
                                        Subtract
                                    </label>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                                            Hours
                                        </label>
                                        <input
                                            type="number"
                                            value={shiftHours}
                                            onChange={(e) =>
                                                setShiftHours(e.target.value)
                                            }
                                            placeholder="5"
                                            className="w-full px-4 py-2 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-brand"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                                            Minutes
                                        </label>
                                        <input
                                            type="number"
                                            value={shiftMinutes}
                                            onChange={(e) =>
                                                setShiftMinutes(e.target.value)
                                            }
                                            placeholder="30"
                                            className="w-full px-4 py-2 bg-white dark:bg-[#0b131e] border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-brand"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Panel */}
                <div className="bg-brand text-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col justify-center min-h-[400px] relative overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent pointer-events-none"></div>
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-brand-100 border-b border-brand-400/30 pb-4 mb-6">
                            Calculation Results
                        </h2>

                        {mode === "difference" && differenceResult && (
                            <div className="text-center space-y-4">
                                <div className="text-sm uppercase tracking-widest text-brand-200 font-bold mb-2">
                                    Total Duration
                                </div>
                                <div className="text-5xl font-black tracking-tight">
                                    {differenceResult.duration.hours}h{" "}
                                    {differenceResult.duration.minutes}m
                                </div>
                                <div className="text-brand-100 font-medium">
                                    {differenceResult.duration.totalSeconds}{" "}
                                    total seconds
                                </div>
                            </div>
                        )}

                        {mode === "shift" && shiftResult && (
                            <div className="text-center space-y-4">
                                <div className="text-sm uppercase tracking-widest text-brand-200 font-bold mb-2">
                                    Resulting Time
                                </div>
                                <div className="text-5xl font-black tracking-tight">
                                    {shiftResult.formatted12Hour}
                                </div>
                                <div className="text-xl text-brand-100 font-medium opacity-90 mt-2">
                                    {shiftResult.formatted24Hour} (24-hour)
                                </div>
                                {shiftResult.daysCrossed !== 0 && (
                                    <div className="mt-6 inline-flex bg-white/20 px-4 py-2 rounded-xl text-sm font-bold shadow-inner">
                                        Crossed into{" "}
                                        {shiftResult.daysCrossed > 0
                                            ? "next day"
                                            : "previous day"}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
