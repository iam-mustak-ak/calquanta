"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    calculateTimeDifference,
    parseClockTime,
    shiftTime,
    TimeDuration,
} from "@workspace/date-time-engines";
import { Clock, History, RotateCcw } from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Time Duration Calculator"
                intro="Calculate the exact duration between two times, or add and subtract hours and minutes from a specific starting time."
            />

            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setMode("difference")}
                    className={`px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 ${
                        mode === "difference"
                            ? "bg-brand text-white shadow-md"
                            : "bg-slate-100 text-cq-text-muted hover:bg-slate-200"
                    }`}
                >
                    <History className="w-4 h-4" /> Time Difference
                </button>
                <button
                    onClick={() => setMode("shift")}
                    className={`px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 ${
                        mode === "shift"
                            ? "bg-brand text-white shadow-md"
                            : "bg-slate-100 text-cq-text-muted hover:bg-slate-200"
                    }`}
                >
                    <Clock className="w-4 h-4" /> Add / Subtract Time
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="cq-tool-panel">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-cq-text">
                            Time Inputs
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-cq-text-muted hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    {mode === "difference" ? (
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="time-start-time-e-g-08-30-am-or-14-00" className="block text-sm font-semibold text-cq-text mb-1.5">
                                    Start Time (e.g. 08:30 AM or 14:00)
                                </label>
                                <input
 id="time-start-time-e-g-08-30-am-or-14-00"
                                    type="text"
                                    value={startTime}
                                    onChange={(e) =>
                                        setStartTime(e.target.value)
                                    }
                                    placeholder="08:00 AM"
                                    className="cq-tool-input"
                                />
                            </div>

                            <div>
                                <label htmlFor="time-end-time-e-g-05-00-pm-or-17-00" className="block text-sm font-semibold text-cq-text mb-1.5">
                                    End Time (e.g. 05:00 PM or 17:00)
                                </label>
                                <input
 id="time-end-time-e-g-05-00-pm-or-17-00"
                                    type="text"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    placeholder="05:00 PM"
                                    className="cq-tool-input"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="time-start-time-e-g-12-00-pm" className="block text-sm font-semibold text-cq-text mb-1.5">
                                    Start Time (e.g. 12:00 PM)
                                </label>
                                <input
 id="time-start-time-e-g-12-00-pm"
                                    type="text"
                                    value={baseTime}
                                    onChange={(e) =>
                                        setBaseTime(e.target.value)
                                    }
                                    placeholder="12:00 PM"
                                    className="cq-tool-input"
                                />
                            </div>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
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
                                        <label htmlFor="time-hours" className="block text-xs font-semibold text-cq-text-muted uppercase tracking-widest mb-1">
                                            Hours
                                        </label>
                                        <input
 id="time-hours"
                                            type="number"
                                            value={shiftHours}
                                            onChange={(e) =>
                                                setShiftHours(e.target.value)
                                            }
                                            placeholder="5"
                                            className="cq-tool-panel w-full px-4 py-2 focus:ring-2 focus:ring-brand"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="time-minutes" className="block text-xs font-semibold text-cq-text-muted uppercase tracking-widest mb-1">
                                            Minutes
                                        </label>
                                        <input
 id="time-minutes"
                                            type="number"
                                            value={shiftMinutes}
                                            onChange={(e) =>
                                                setShiftMinutes(e.target.value)
                                            }
                                            placeholder="30"
                                            className="cq-tool-panel w-full px-4 py-2 focus:ring-2 focus:ring-brand"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Panel */}
                <div className="cq-tool-result flex flex-col justify-center min-h-[400px] relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold text-cq-text-muted border-b border-cq-blue/15 pb-4 mb-6">
                            Calculation Results
                        </h2>

                        {mode === "difference" && differenceResult && (
                            <div className="text-center space-y-4">
                                <div className="text-sm uppercase tracking-widest text-cq-text-muted font-bold mb-2">
                                    Total Duration
                                </div>
                                <div className="text-5xl font-black tracking-tight">
                                    {differenceResult.duration.hours}h{" "}
                                    {differenceResult.duration.minutes}m
                                </div>
                                <div className="text-cq-text-muted font-medium">
                                    {differenceResult.duration.totalSeconds}{" "}
                                    total seconds
                                </div>
                            </div>
                        )}

                        {mode === "shift" && shiftResult && (
                            <div className="text-center space-y-4">
                                <div className="text-sm uppercase tracking-widest text-cq-text-muted font-bold mb-2">
                                    Resulting Time
                                </div>
                                <div className="text-5xl font-black tracking-tight">
                                    {shiftResult.formatted12Hour}
                                </div>
                                <div className="text-xl text-cq-text-muted font-medium mt-2">
                                    {shiftResult.formatted24Hour} (24-hour)
                                </div>
                                {shiftResult.daysCrossed !== 0 && (
                                    <div className="mt-6 inline-flex bg-cq-bg px-4 py-2 rounded-xl text-sm font-bold">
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
