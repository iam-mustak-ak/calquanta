"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { calculateInflation, US_CPI_DATA } from "@workspace/financial-engines";
import {
    Activity,
    Coins,
    History,
    Info,
    LineChart,
    RotateCcw,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Inflation Calculator: CPI & Purchasing Power"
                intro="Understand the real value of your money. Calculate how historical or projected inflation erodes purchasing power over time."
                actions={<button type="button" onClick={handleReset} className="cq-tool-action"><RotateCcw className="w-4 h-4" /> Reset</button>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Input Panel */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="cq-tool-panel">
                        <div className="flex bg-cq-bg-subtle p-1.5 rounded-cq-md mb-8">
                            <button
                                onClick={() => setMode("projection")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    mode === "projection"
                                        ? "bg-white text-brand shadow-sm"
                                        : "text-cq-text-muted hover:text-cq-text"
                                }`}
                            >
                                <TrendingUp className="w-4 h-4" />
                                Project Future
                            </button>
                            <button
                                onClick={() => setMode("historical")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    mode === "historical"
                                        ? "bg-white text-brand shadow-sm"
                                        : "text-cq-text-muted hover:text-cq-text"
                                }`}
                            >
                                <History className="w-4 h-4" />
                                Historical (US)
                            </button>
                        </div>

                        {mode === "projection" ? (
                            <div className="space-y-8 animate-in fade-in slide-in-from-left-4">
                                <div className="space-y-3">
                                    <label htmlFor="inflation-initial-amount" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                        Initial Amount
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">
                                            $
                                        </div>
                                        <input
 id="inflation-initial-amount"
                                            type="number"
                                            value={amount}
                                            onChange={(e) =>
                                                setAmount(e.target.value)
                                            }
                                            className="cq-tool-input border-2 pl-12 pr-6 font-black text-3xl tabular-nums"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label htmlFor="inflation-annual-rate" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                            Annual Rate (%)
                                        </label>
                                        <input
 id="inflation-annual-rate"
                                            type="number"
                                            value={rate}
                                            onChange={(e) =>
                                                setRate(e.target.value)
                                            }
                                            className="cq-tool-input border-2"
                                            step="0.1"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="inflation-years" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                            Years
                                        </label>
                                        <input
 id="inflation-years"
                                            type="number"
                                            value={years}
                                            onChange={(e) =>
                                                setYears(e.target.value)
                                            }
                                            className="cq-tool-input border-2"
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                                <div className="space-y-3">
                                    <label htmlFor="inflation-investment-amount" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                        Investment Amount
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">
                                            $
                                        </div>
                                        <input
 id="inflation-investment-amount"
                                            type="number"
                                            value={histAmount}
                                            onChange={(e) =>
                                                setHistAmount(e.target.value)
                                            }
                                            className="cq-tool-input border-2 pl-12 pr-6 font-black text-3xl tabular-nums"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label htmlFor="inflation-start-year" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                            Start Year
                                        </label>
                                        <select
 id="inflation-start-year"
                                            value={startYear}
                                            onChange={(e) =>
                                                setStartYear(e.target.value)
                                            }
                                            className="cq-tool-input border-2 appearance-none cursor-pointer"
                                        >
                                            {availableYears.map((y) => (
                                                <option key={y} value={y}>
                                                    {y}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="inflation-target-year" className="block text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                            Target Year
                                        </label>
                                        <select
 id="inflation-target-year"
                                            value={endYear}
                                            onChange={(e) =>
                                                setEndYear(e.target.value)
                                            }
                                            className="cq-tool-input border-2 appearance-none cursor-pointer"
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

                    <div className="cq-tool-result relative overflow-hidden group">
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-cq-bg p-3 rounded-cq-lg text-brand">
                                <Info className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">
                                    Purchasing Power
                                </h4>
                                <p className="text-cq-text-muted text-xs leading-relaxed">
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
                            <div className="cq-tool-panel relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 bg-slate-50 rounded-bl-cq-lg border-l border-b border-slate-100">
                                    <div className="text-[10px] font-black text-cq-text-muted uppercase tracking-widest block mb-1 text-right">
                                        Total Increase
                                    </div>
                                    <div className="text-xl font-black text-brand tabular-nums">
                                        {result.totalInflation}%
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                                    <div className="space-y-2">
                                        <p className="text-xs font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                            Adjusted Value
                                        </p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-6xl font-black text-cq-text tabular-nums">
                                                $
                                                {result.futureValue.toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-cq-text-muted italic">
                                            Expected cost of goods
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-cq-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <TrendingDown className="w-4 h-4 text-red-700" />
                                                <span className="text-xs font-black text-red-700 uppercase tracking-wider">
                                                    Power Erosion
                                                </span>
                                            </div>
                                            <div className="text-2xl font-black text-cq-text tabular-nums">
                                                $
                                                {result.purchasingPower.toLocaleString()}
                                            </div>
                                            <p className="text-[10px] text-cq-text-muted leading-tight mt-1">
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
                                <div className="cq-tool-panel group">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-cq-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <Coins className="w-6 h-6 text-indigo-500" />
                                    </div>
                                    <p className="text-xs font-black text-cq-text-muted uppercase tracking-widest mb-1">
                                        Difference
                                    </p>
                                    <div className="text-3xl font-black text-cq-text tabular-nums">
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

                                <div className="cq-tool-panel group">
                                    <div className="w-12 h-12 bg-blue-500/10 rounded-cq-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <LineChart className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <p className="text-xs font-black text-cq-text-muted uppercase tracking-widest mb-1">
                                        Avg Rate
                                    </p>
                                    <div className="text-3xl font-black text-cq-text tabular-nums">
                                        {mode === "projection"
                                            ? rate
                                            : result.avgRate}
                                        %
                                    </div>
                                </div>
                            </div>

                            {/* Chart Illustration Placeholder / Mini Table */}
                            <div className="cq-tool-panel">
                                <h3 className="text-sm font-black text-cq-text flex items-center gap-2 mb-6 uppercase tracking-wider">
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
                                <div className="flex justify-between mt-4 text-[10px] font-black text-cq-text-muted uppercase tracking-tighter">
                                    <span>Start</span>
                                    <span>Mid-Term</span>
                                    <span>End-Term</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-cq-border rounded-cq-lg opacity-50 text-center">
                            <Wallet className="w-16 h-16 text-slate-300 mb-6" />
                            <p className="text-2xl font-black text-cq-text-muted italic">
                                Choose your parameters to analyze inflation
                                effects
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <p className="mt-8 text-sm text-cq-text-muted">
                Historical mode uses selected completed-year CPI-U annual averages, not projections.
                Source: <a className="text-brand underline" href="https://www.bls.gov/regions/northeast/data/consumerpriceindex_us_table.htm">Bureau of Labor Statistics CPI-U table</a>.
                Future-year scenarios belong in projection mode.
            </p>
        </div>
    );
}
