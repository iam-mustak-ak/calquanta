"use client";

import {
    convertTemperature,
    TemperatureUnit,
} from "@workspace/physics-engines";
import {
    ArrowLeft,
    ArrowRightLeft,
    Flame,
    RotateCcw,
    Thermometer,
    Zap,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

export function TemperatureCalculator() {
    const [inputValue, setInputValue] = useState<string>("25");
    const [fromUnit, setFromUnit] = useState<TemperatureUnit>("celsius");

    const result = useMemo(() => {
        const val = parseFloat(inputValue);
        if (isNaN(val)) return null;
        return convertTemperature(val, fromUnit);
    }, [inputValue, fromUnit]);

    const handleReset = () => {
        setInputValue("25");
        setFromUnit("celsius");
    };

    const units: { id: TemperatureUnit; label: string; symbol: string }[] = [
        { id: "celsius", label: "Celsius", symbol: "°C" },
        { id: "fahrenheit", label: "Fahrenheit", symbol: "°F" },
        { id: "kelvin", label: "Kelvin", symbol: "K" },
        { id: "rankine", label: "Rankine", symbol: "°R" },
    ];

    const getUnitClass = (unitId: TemperatureUnit) => {
        switch (unitId) {
            case "celsius":
                return "from-blue-500 to-emerald-500";
            case "fahrenheit":
                return "from-orange-500 to-red-500";
            case "kelvin":
                return "from-purple-500 to-indigo-500";
            case "rankine":
                return "from-amber-400 to-orange-600";
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-12 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
                            Temperature{" "}
                            <span className="text-brand">Converter</span>: Celsius to Fahrenheit
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                            A high-precision tool to convert temperatures
                            between all major scientific and standard scales
                            instantly.
                        </p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl transition-all active:scale-95 text-sm"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </button>
                </div>
            </header>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
                {/* Input Section */}
                <div className="lg:col-span-5 space-y-8">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 md:p-10 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform"></div>

                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3 relative z-10">
                            <Thermometer className="text-brand w-6 h-6" />
                            Select Input
                        </h2>

                        <div className="space-y-8 relative z-10">
                            {/* Input Value */}
                            <div className="space-y-3">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                    Enter Temperature
                                </label>
                                <div className="relative group">
                                    <input
                                        type="number"
                                        value={inputValue}
                                        onChange={(e) =>
                                            setInputValue(e.target.value)
                                        }
                                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-2xl py-5 px-6 outline-none transition-all font-black text-3xl tabular-nums"
                                        placeholder="0"
                                    />
                                    <div className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-black text-brand italic">
                                        {
                                            units.find((u) => u.id === fromUnit)
                                                ?.symbol
                                        }
                                    </div>
                                </div>
                            </div>

                            {/* Unit Grid */}
                            <div className="space-y-3">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                    Current Unit
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {units.map((u) => (
                                        <button
                                            key={u.id}
                                            onClick={() => setFromUnit(u.id)}
                                            className={`p-4 rounded-2xl border-2 transition-all text-left group ${
                                                fromUnit === u.id
                                                    ? "border-brand bg-brand/5 ring-4 ring-brand/10"
                                                    : "border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                                            }`}
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <span
                                                    className={`text-xs font-black uppercase tracking-widest ${
                                                        fromUnit === u.id
                                                            ? "text-brand"
                                                            : "text-slate-400"
                                                    }`}
                                                >
                                                    {u.label}
                                                </span>
                                                {fromUnit === u.id && (
                                                    <Zap className="w-3 h-3 text-brand fill-brand" />
                                                )}
                                            </div>
                                            <span
                                                className={`text-xl font-black ${
                                                    fromUnit === u.id
                                                        ? "text-slate-900 dark:text-white"
                                                        : "text-slate-500"
                                                }`}
                                            >
                                                {u.symbol}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-4xl p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/10 rounded-full translate-x-10 -translate-y-10"></div>
                        <div className="flex items-start gap-5 relative z-10">
                            <div className="bg-brand/20 p-4 rounded-2xl">
                                <Flame className="w-6 h-6 text-brand" />
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-black text-lg uppercase tracking-wider">
                                    Quick Calculation Tip
                                </h4>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    Celsius and Fahrenheit are equal at exactly{" "}
                                    <strong className="text-white">-40°</strong>
                                    . Kelvin is the absolute temperature scale
                                    used in physics where 0K is absolute zero.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-7 space-y-6">
                    {result ? (
                        <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="grid sm:grid-cols-2 gap-6">
                                {units.map((u) => (
                                    <div
                                        key={u.id}
                                        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm transition-all hover:shadow-md group ${
                                            fromUnit === u.id
                                                ? "opacity-50 ring-2 ring-slate-100 dark:ring-slate-800"
                                                : ""
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div
                                                className={`text-[10px] font-black uppercase tracking-[0.25em] py-1 px-3 rounded-full text-white bg-linear-to-r ${getUnitClass(u.id)}`}
                                            >
                                                {u.label}
                                            </div>
                                            {fromUnit === u.id && (
                                                <span className="text-[10px] font-black text-slate-400 uppercase italic">
                                                    Input Unit
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-5xl font-black text-slate-900 dark:text-white tabular-nums tracking-tighter">
                                                {result[u.id].toLocaleString()}
                                            </span>
                                            <span className="text-2xl font-black text-slate-300 dark:text-slate-600 italic">
                                                {u.symbol}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Scale Visualization */}
                            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-10 mt-4 relative overflow-hidden">
                                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-2">
                                    <ArrowRightLeft className="w-5 h-5 text-brand" />
                                    Scale Relationship
                                </h3>

                                <div className="space-y-10">
                                    {/* Celsius vs Kelvin */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                                Celsius / Kelvin Range
                                            </span>
                                            <div className="text-xs font-bold text-slate-500 bg-white dark:bg-slate-800 px-3 py-1 rounded-full shadow-sm">
                                                +273.15 Offset
                                            </div>
                                        </div>
                                        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-full flex overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[30%]"></div>
                                            <div className="h-full bg-emerald-500 w-[70%]"></div>
                                        </div>
                                    </div>

                                    {/* Formula Insight */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
                                            <p className="text-[10px] font-black text-slate-400 uppercase mb-2">
                                                C to F Formula
                                            </p>
                                            <p className="text-lg font-black font-mono">
                                                °F = (°C × 9/5) + 32
                                            </p>
                                        </div>
                                        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
                                            <p className="text-[10px] font-black text-slate-400 uppercase mb-2">
                                                C to K Formula
                                            </p>
                                            <p className="text-lg font-black font-mono">
                                                K = °C + 273.15
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-4xl opacity-50">
                            <Thermometer className="w-20 h-20 text-slate-300 mb-8 animate-pulse" />
                            <p className="text-2xl font-black text-slate-400 italic text-center max-w-sm">
                                Enter a value to see conversions across all
                                scales
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
