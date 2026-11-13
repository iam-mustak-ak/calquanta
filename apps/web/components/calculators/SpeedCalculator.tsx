"use client";

import {
    calculateDistance,
    calculateSpeed,
    calculateTime,
    type DistanceUnit,
    type SpeedUnit,
    type TimeUnit,
} from "@workspace/physics-engines";
import {
    ArrowLeft,
    Calculator,
    Clock,
    Gauge,
    Move,
    RotateCcw,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

type SolveMode = "speed" | "distance" | "time";

export function SpeedCalculator() {
    const [mode, setMode] = useState<SolveMode>("speed");

    // Inputs
    const [distance, setDistance] = useState<string>("100");
    const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>("m");

    const [time, setTime] = useState<string>("10");
    const [timeUnit, setTimeUnit] = useState<TimeUnit>("seconds");

    const [speed, setSpeed] = useState<string>("10");
    const [speedUnit, setSpeedUnit] = useState<SpeedUnit>("m/s");

    const result = useMemo(() => {
        const d = parseFloat(distance) || 0;
        const t = parseFloat(time) || 0;
        const s = parseFloat(speed) || 0;

        try {
            if (mode === "speed") {
                if (t === 0) return null;
                return {
                    type: "speed" as const,
                    values: calculateSpeed(d, distanceUnit, t, timeUnit),
                };
            } else if (mode === "distance") {
                return {
                    type: "distance" as const,
                    value: calculateDistance(
                        s,
                        speedUnit,
                        t,
                        timeUnit,
                        distanceUnit,
                    ),
                };
            } else {
                if (s === 0) return null;
                return {
                    type: "time" as const,
                    value: calculateTime(
                        d,
                        distanceUnit,
                        s,
                        speedUnit,
                        timeUnit,
                    ),
                };
            }
        } catch {
            return null;
        }
    }, [mode, distance, distanceUnit, time, timeUnit, speed, speedUnit]);

    const resetFields = () => {
        setDistance("100");
        setTime("10");
        setSpeed("10");
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
                    Speed, Distance and Time Calculator
                </h1>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Solve for any variable in the motion equation. Convert
                    between metric and imperial units with astronomical
                    precision.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Control Panel */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-brand/5 p-6 md:p-8">
                        {/* Mode Selector */}
                        <div className="space-y-4 mb-8">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                What are you solving for?
                            </label>
                            <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                                {(
                                    ["speed", "distance", "time"] as SolveMode[]
                                ).map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setMode(m)}
                                        className={`py-2.5 text-xs font-black rounded-lg transition-all capitalize ${
                                            mode === m
                                                ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                        }`}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Distance Input */}
                            {mode !== "distance" && (
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                        <Move className="w-3.5 h-3.5 text-brand" />{" "}
                                        Distance
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            value={distance}
                                            onChange={(e) =>
                                                setDistance(e.target.value)
                                            }
                                            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                        />
                                        <select
                                            value={distanceUnit}
                                            onChange={(e) =>
                                                setDistanceUnit(
                                                    e.target
                                                        .value as DistanceUnit,
                                                )
                                            }
                                            className="w-24 px-2 py-3 bg-slate-100 dark:bg-slate-700 border-none rounded-xl text-xs font-black text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                                        >
                                            <option value="m">m</option>
                                            <option value="km">km</option>
                                            <option value="miles">miles</option>
                                            <option value="feet">ft</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* Time Input */}
                            {mode !== "time" && (
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                        <Clock className="w-3.5 h-3.5 text-brand" />{" "}
                                        Time
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            value={time}
                                            onChange={(e) =>
                                                setTime(e.target.value)
                                            }
                                            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                        />
                                        <select
                                            value={timeUnit}
                                            onChange={(e) =>
                                                setTimeUnit(
                                                    e.target.value as TimeUnit,
                                                )
                                            }
                                            className="w-24 px-2 py-3 bg-slate-100 dark:bg-slate-700 border-none rounded-xl text-xs font-black text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                                        >
                                            <option value="seconds">sec</option>
                                            <option value="minutes">min</option>
                                            <option value="hours">hr</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* Speed Input */}
                            {mode !== "speed" && (
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                        <Gauge className="w-3.5 h-3.5 text-brand" />{" "}
                                        Speed
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            value={speed}
                                            onChange={(e) =>
                                                setSpeed(e.target.value)
                                            }
                                            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                        />
                                        <select
                                            value={speedUnit}
                                            onChange={(e) =>
                                                setSpeedUnit(
                                                    e.target.value as SpeedUnit,
                                                )
                                            }
                                            className="w-24 px-2 py-3 bg-slate-100 dark:bg-slate-700 border-none rounded-xl text-xs font-black text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                                        >
                                            <option value="m/s">m/s</option>
                                            <option value="km/h">km/h</option>
                                            <option value="mph">mph</option>
                                            <option value="knots">knots</option>
                                            <option value="ft/s">ft/s</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={resetFields}
                                className="w-full py-3 text-slate-400 hover:text-brand flex items-center justify-center gap-2 text-[10px] font-black transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" /> RESET
                                FIELDS
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Area */}
                <div className="lg:col-span-7 space-y-6">
                    {result ? (
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-brand/5 overflow-hidden">
                            <div className="p-8 md:p-10 text-center bg-linear-to-b from-brand/5 to-transparent">
                                <h2 className="text-[10px] font-black text-brand uppercase tracking-[0.3em] mb-4">
                                    Calculated {mode}
                                </h2>
                                {result.type === "speed" && (
                                    <div className="space-y-6">
                                        <div className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter">
                                            {result.values["km/h"].toFixed(2)}{" "}
                                            <span className="text-brand text-2xl uppercase">
                                                km/h
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {(
                                                Object.entries(
                                                    result.values,
                                                ) as [SpeedUnit, number][]
                                            )
                                                .filter(
                                                    ([unit]) => unit !== "km/h",
                                                )
                                                .map(([unit, val]) => (
                                                    <div
                                                        key={unit}
                                                        className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700"
                                                    >
                                                        <div className="text-lg font-black text-slate-900 dark:text-white">
                                                            {val.toFixed(2)}
                                                        </div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase">
                                                            {unit}
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                )}
                                {result.type === "distance" && (
                                    <div className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter">
                                        {result.value.toFixed(2)}{" "}
                                        <span className="text-brand text-2xl uppercase">
                                            {distanceUnit}
                                        </span>
                                    </div>
                                )}
                                {result.type === "time" && (
                                    <div className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter">
                                        {result.value.toFixed(2)}{" "}
                                        <span className="text-brand text-2xl uppercase">
                                            {timeUnit}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="p-6 md:p-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                                <div className="flex items-start gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-brand/5 shadow-xs">
                                    <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                                        <Calculator className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-black text-brand uppercase tracking-widest mb-1">
                                            Formula Used
                                        </h4>
                                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                            {mode === "speed" &&
                                                "Speed = Distance / Time"}
                                            {mode === "distance" &&
                                                "Distance = Speed × Time"}
                                            {mode === "time" &&
                                                "Time = Distance / Speed"}
                                        </p>
                                        <p className="text-[10px] text-slate-400 mt-1 font-medium italic">
                                            Units were normalized to meters and
                                            seconds for calculation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 h-96 flex flex-col items-center justify-center text-center p-8">
                            <Gauge className="w-16 h-16 text-slate-200 dark:text-slate-800 mb-4" />
                            <h3 className="text-lg font-bold text-slate-400 dark:text-slate-600 mb-2">
                                Insufficient Data
                            </h3>
                            <p className="text-sm text-slate-400 dark:text-slate-600 max-w-xs font-medium">
                                {" "}
                                Please provide non-zero values for the required
                                fields to calculate the result.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
