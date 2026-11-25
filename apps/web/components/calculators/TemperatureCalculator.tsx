"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    convertTemperature,
    TemperatureUnit,
} from "@workspace/physics-engines";
import {
    ArrowRightLeft,
    Flame,
    RotateCcw,
    Thermometer,
    Zap,
} from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Temperature Converter: Celsius to Fahrenheit"
                intro="A high-precision tool to convert temperatures between all major scientific and standard scales instantly."
                actions={<button type="button" onClick={handleReset} className="cq-tool-action"><RotateCcw className="w-4 h-4" /> Reset</button>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Input Section */}
                <div className="lg:col-span-5 space-y-8">
                    <div className="cq-tool-panel relative overflow-hidden">

                        <h2 className="text-2xl font-black text-cq-text mb-8 flex items-center gap-3 relative z-10">
                            <Thermometer className="text-brand w-6 h-6" />
                            Select Input
                        </h2>

                        <div className="space-y-8 relative z-10">
                            {/* Input Value */}
                            <div className="space-y-3">
                                <label htmlFor="temperature-enter-temperature" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                    Enter Temperature
                                </label>
                                <div className="relative group">
                                    <input
 id="temperature-enter-temperature"
                                        type="number"
                                        value={inputValue}
                                        onChange={(e) =>
                                            setInputValue(e.target.value)
                                        }
                                        className="cq-tool-input border-2 font-black text-3xl tabular-nums"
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
                                <label className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                    Current Unit
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {units.map((u) => (
                                        <button
                                            key={u.id}
                                            onClick={() => setFromUnit(u.id)}
                                            className={`p-4 rounded-cq-lg border-2 transition-all text-left group ${
                                                fromUnit === u.id
                                                    ? "border-brand bg-brand/5 ring-4 ring-brand/10"
                                                    : "border-slate-100 hover:border-slate-300"
                                            }`}
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <span
                                                    className={`text-xs font-black uppercase tracking-widest ${
                                                        fromUnit === u.id
                                                            ? "text-brand"
                                                            : "text-cq-text-muted"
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
                                                        ? "text-cq-text"
                                                        : "text-cq-text-muted"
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

                    <div className="cq-tool-result relative overflow-hidden">
                        <div className="flex items-start gap-5 relative z-10">
                            <div className="bg-cq-bg p-4 rounded-cq-md">
                                <Flame className="w-6 h-6 text-brand" />
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-black text-lg uppercase tracking-wider">
                                    Quick Calculation Tip
                                </h4>
                                <p className="text-cq-text-muted text-sm leading-relaxed">
                                    Celsius and Fahrenheit are equal at exactly{" "}
                                    <strong className="text-cq-navy">-40°</strong>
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
                                        className={`cq-tool-panel transition-all hover:shadow-cq-md group ${
                                            fromUnit === u.id
                                                ? "opacity-50 ring-2 ring-slate-100"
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
                                                <span className="text-[10px] font-black text-cq-text-muted uppercase italic">
                                                    Input Unit
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-5xl font-black text-cq-text tabular-nums tracking-tighter">
                                                {result[u.id].toLocaleString()}
                                            </span>
                                            <span className="text-2xl font-black text-slate-300 italic">
                                                {u.symbol}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Scale Visualization */}
                            <div className="cq-tool-panel mt-4">
                                <h3 className="text-xl font-black text-cq-text mb-8 flex items-center gap-2">
                                    <ArrowRightLeft className="w-5 h-5 text-brand" />
                                    Scale Relationship
                                </h3>

                                <div className="space-y-10">
                                    {/* Celsius vs Kelvin */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-xs font-black text-cq-text-muted uppercase tracking-widest">
                                                Celsius / Kelvin Range
                                            </span>
                                            <div className="text-xs font-bold text-cq-text-muted bg-white px-3 py-1 rounded-full shadow-sm">
                                                +273.15 Offset
                                            </div>
                                        </div>
                                        <div className="h-4 w-full bg-slate-200 rounded-full flex overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[30%]"></div>
                                            <div className="h-full bg-emerald-500 w-[70%]"></div>
                                        </div>
                                    </div>

                                    {/* Formula Insight */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="cq-tool-tile">
                                            <p className="text-[10px] font-black text-cq-text-muted uppercase mb-2">
                                                C to F Formula
                                            </p>
                                            <p className="text-lg font-black font-mono">
                                                °F = (°C × 9/5) + 32
                                            </p>
                                        </div>
                                        <div className="cq-tool-tile">
                                            <p className="text-[10px] font-black text-cq-text-muted uppercase mb-2">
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
                        <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-cq-border rounded-cq-lg opacity-50">
                            <Thermometer className="w-20 h-20 text-slate-300 mb-8 animate-pulse" />
                            <p className="text-2xl font-black text-cq-text-muted italic text-center max-w-sm">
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
