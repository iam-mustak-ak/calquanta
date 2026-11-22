"use client";

import { calculateInflation, US_CPI_DATA } from "@workspace/financial-engines";
import {
    Activity,
    ArrowLeft,
    Coins,
    History,
    Info,
    LineChart,
    RotateCcw,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

interface InflationModeResult {
    futureValue: number;
    purchasingPower: number;
    totalInflation: number;
    avgRate?: number;
}

export function InflationCalculator() {
    const [mode, setMode] = useState<"projection" | "historical">("projection");

    // Projection State
    const [amount, setAmount] = useState<string>("1000");
    const [rate, setRate] = useState<string>("3.5");
    const [years, setYears] = useState<string>("10");

    // Historical State
    const [histAmount, setHistAmount] = useState<string>("100");
    const [startYear, setStartYear] = useState<string>("2000");
    const [endYear, setEndYear] = useState<string>("2025");

    const result = useMemo(() => {
        if (mode === "projection") {
            const a = parseFloat(amount);
            const r = parseFloat(rate);
            const y = parseFloat(years);
            if (isNaN(a) || isNaN(r) || isNaN(y)) return null;
            return calculateInflation({ amount: a, averageRate: r, years: y });
        } else {
            const a = parseFloat(histAmount);
            const sYear = parseInt(startYear);
            const eYear = parseInt(endYear);

            const sCPI = US_CPI_DATA[sYear];
            const eCPI = US_CPI_DATA[eYear];

            if (isNaN(a) || !sCPI || !eCPI) return null;

            const futureValue = (a * eCPI) / sCPI;
            const totalInflation = ((eCPI - sCPI) / sCPI) * 100;
            const yearsDiff = eYear - sYear;
            const avgRate =
                yearsDiff > 0
                    ? (Math.pow(eCPI / sCPI, 1 / yearsDiff) - 1) * 100
                    : 0;

            return {
                futureValue: parseFloat(futureValue.toFixed(2)),
                purchasingPower: parseFloat((a / (eCPI / sCPI)).toFixed(2)),
                totalInflation: parseFloat(totalInflation.toFixed(2)),
                avgRate: parseFloat(avgRate.toFixed(2)),
            };
        }
    }, [
        mode,
        amount,
        rate,
        years,
        histAmount,
        startYear,
        endYear,
    ]) as InflationModeResult | null;

    const handleReset = () => {
        setAmount("1000");
        setRate("3.5");
        setYears("10");
        setHistAmount("100");
        setStartYear("2000");
        setEndYear("2025");
    };

    const availableYears = Object.keys(US_CPI_DATA)
        .map(Number)
        .sort((a, b) => b - a);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
                            Inflation{" "}
                            <span className="text-brand">Calculator</span>: CPI &amp; Purchasing Power
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                            Understand the real value of your money. Calculate
                            how historical or projected inflation erodes
                            purchasing power over time.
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

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Input Panel */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 md:p-10 shadow-sm">
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl mb-10">
                            <button
                                onClick={() => setMode("projection")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    mode === "projection"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                <TrendingUp className="w-4 h-4" />
                                Project Future
                            </button>
                            <button
                                onClick={() => setMode("historical")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    mode === "historical"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                <History className="w-4 h-4" />
                                Historical (US)
                            </button>
                        </div>

                        {mode === "projection" ? (
                            <div className="space-y-8 animate-in fade-in slide-in-from-left-4">
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                        Initial Amount
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">
                                            $
                                        </div>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) =>
                                                setAmount(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-2xl py-5 pl-12 pr-6 outline-none transition-all font-black text-3xl tabular-nums"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                            Annual Rate (%)
                                        </label>
                                        <input
                                            type="number"
                                            value={rate}
                                            onChange={(e) =>
                                                setRate(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-4 px-5 outline-none transition-all font-bold text-xl"
                                            step="0.1"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                            Years
                                        </label>
                                        <input
                                            type="number"
                                            value={years}
                                            onChange={(e) =>
                                                setYears(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-4 px-5 outline-none transition-all font-bold text-xl"
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                        Investment Amount
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">
                                            $
                                        </div>
                                        <input
                                            type="number"
                                            value={histAmount}
                                            onChange={(e) =>
                                                setHistAmount(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-2xl py-5 pl-12 pr-6 outline-none transition-all font-black text-3xl tabular-nums"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                            Start Year
                                        </label>
                                        <select
                                            value={startYear}
                                            onChange={(e) =>
                                                setStartYear(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-4 px-4 outline-none transition-all font-bold text-lg appearance-none cursor-pointer"
                                        >
                                            {availableYears.map((y) => (
                                                <option key={y} value={y}>
                                                    {y}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                            Target Year
                                        </label>
                                        <select
                                            value={endYear}
                                            onChange={(e) =>
                                                setEndYear(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-4 px-4 outline-none transition-all font-bold text-lg appearance-none cursor-pointer"
                                        >
                                            {availableYears.map((y) => (
                                                <option key={y} value={y}>
                                                    {y}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-slate-900 rounded-4xl p-8 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-1000"></div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-white/10 p-3 rounded-2xl text-brand">
                                <Info className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">
                                    Purchasing Power
                                </h4>
                                <p className="text-slate-400 text-xs leading-relaxed">
                                    Inflation means your money buys less over
                                    time. A 3% annual inflation rate means $100
                                    today buys about $74 worth of goods in 10
                                    years.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-7 space-y-6">
                    {result ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Value Comparison Card */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-10 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-bl-4xl border-l border-b border-slate-100 dark:border-slate-800">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 text-right">
                                        Total Increase
                                    </div>
                                    <div className="text-xl font-black text-brand tabular-nums">
                                        {result.totalInflation}%
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-10 items-center">
                                    <div className="space-y-2">
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                                            Adjusted Value
                                        </p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-6xl font-black text-slate-900 dark:text-white tabular-nums">
                                                $
                                                {result.futureValue.toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-500 italic">
                                            Expected cost of goods
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-3xl">
                                            <div className="flex items-center gap-2 mb-2">
                                                <TrendingDown className="w-4 h-4 text-red-500" />
                                                <span className="text-xs font-black text-red-500 uppercase tracking-wider">
                                                    Power Erosion
                                                </span>
                                            </div>
                                            <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">
                                                $
                                                {result.purchasingPower.toLocaleString()}
                                            </div>
                                            <p className="text-[10px] text-slate-500 leading-tight mt-1">
                                                What your current $
                                                {mode === "projection"
                                                    ? amount
                                                    : histAmount}{" "}
                                                would feel like at the end of
                                                the term.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 group transition-all hover:bg-white dark:hover:bg-slate-800/80">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <Coins className="w-6 h-6 text-indigo-500" />
                                    </div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                        Difference
                                    </p>
                                    <div className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                                        +$
                                        {(
                                            result.futureValue -
                                            (parseFloat(
                                                mode === "projection"
                                                    ? amount
                                                    : histAmount,
                                            ) || 0)
                                        ).toLocaleString(undefined, {
                                            minimumFractionDigits: 2,
                                        })}
                                    </div>
                                </div>

                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 group transition-all hover:bg-white dark:hover:bg-slate-800/80">
                                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <LineChart className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                        Avg Rate
                                    </p>
                                    <div className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                                        {mode === "projection"
                                            ? rate
                                            : result.avgRate}
                                        %
                                    </div>
                                </div>
                            </div>

                            {/* Chart Illustration Placeholder / Mini Table */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8">
                                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 mb-6 uppercase tracking-wider">
                                    <Activity className="w-4 h-4 text-brand" />
                                    Cumulative Impact
                                </h3>
                                <div className="grid grid-cols-5 gap-2 h-24 items-end">
                                    <div className="bg-brand/20 h-[30%] rounded-t-lg"></div>
                                    <div className="bg-brand/40 h-[45%] rounded-t-lg"></div>
                                    <div className="bg-brand/60 h-[65%] rounded-t-lg"></div>
                                    <div className="bg-brand/80 h-[85%] rounded-t-lg"></div>
                                    <div className="bg-brand h-full rounded-t-lg relative">
                                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-brand italic">
                                            +{result.totalInflation}%
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between mt-4 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                    <span>Start</span>
                                    <span>Mid-Term</span>
                                    <span>End-Term</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-4xl opacity-50 text-center">
                            <Wallet className="w-16 h-16 text-slate-300 mb-6" />
                            <p className="text-2xl font-black text-slate-400 italic">
                                Choose your parameters to analyze inflation
                                effects
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <p className="mt-8 text-sm text-slate-500">
                Historical mode uses selected completed-year CPI-U annual averages, not projections.
                Source: <a className="text-brand underline" href="https://www.bls.gov/regions/northeast/data/consumerpriceindex_us_table.htm">Bureau of Labor Statistics CPI-U table</a>.
                Future-year scenarios belong in projection mode.
            </p>
        </div>
    );
}
