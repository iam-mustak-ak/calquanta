"use client";

import { BMIResult, calculateBMI } from "@workspace/health-fitness-engines";
import { ArrowLeft, RefreshCw, Ruler, Weight } from "@/components/content-icons";
import Link from "next/link";
import { useState } from "react";

export function BmiCalculator() {
    const [unit, setUnit] = useState<"metric" | "imperial">("imperial");

    // Imperial State
    const [weightLbs, setWeightLbs] = useState<string>("160");
    const [heightFt, setHeightFt] = useState<string>("5");
    const [heightIn, setHeightIn] = useState<string>("10");

    // Metric State
    const [weightKg, setWeightKg] = useState<string>("72.5");
    const [heightCm, setHeightCm] = useState<string>("178");

    // Initialize with default calculation
    const [result, setResult] = useState<BMIResult | null>(() =>
        calculateBMI({ weight: 160, height: 70, unit: "imperial" }),
    );

    const toggleUnit = (newUnit: "metric" | "imperial") => {
        if (newUnit === unit) return;

        if (newUnit === "imperial") {
            // Metric -> Imperial
            const kg = parseFloat(weightKg) || 0;
            const cm = parseFloat(heightCm) || 0;
            if (kg > 0) setWeightLbs((kg * 2.20462).toFixed(1));
            if (cm > 0) {
                const totalInches = cm / 2.54;
                setHeightFt(Math.floor(totalInches / 12).toString());
                setHeightIn((totalInches % 12).toFixed(1));
            }
        } else {
            // Imperial -> Metric
            const lbs = parseFloat(weightLbs) || 0;
            const ft = parseFloat(heightFt) || 0;
            const inch = parseFloat(heightIn) || 0;
            if (lbs > 0) setWeightKg((lbs / 2.20462).toFixed(1));
            if (ft > 0 || inch > 0) {
                const totalInches = ft * 12 + inch;
                setHeightCm((totalInches * 2.54).toFixed(1));
            }
        }
        setUnit(newUnit);
        // Clear result or strictly convert it?
        // Let's keep the result as is, user will hit calculate again if needed,
        // or we could auto-calculate. Let's auto-calculate for smoothness.
        // Actually, if we convert inputs, the result should ideally stay same (approx).
    };

    const handleCalculate = () => {
        let weightVal = 0;
        let heightVal = 0;

        if (unit === "imperial") {
            weightVal = parseFloat(weightLbs);
            const ft = parseFloat(heightFt) || 0;
            const inch = parseFloat(heightIn) || 0;
            heightVal = ft * 12 + inch;
        } else {
            weightVal = parseFloat(weightKg);
            heightVal = parseFloat(heightCm);
        }

        if (weightVal > 0 && heightVal > 0) {
            const res = calculateBMI({
                weight: weightVal,
                height: heightVal,
                unit,
            });
            setResult(res);
        }
    };

    const getCategoryColor = (category: string) => {
        if (category === "Underweight") return "text-blue-500 bg-blue-100";
        if (category === "Normal weight") return "text-green-500 bg-green-100";
        if (category === "Overweight") return "text-yellow-500 bg-yellow-100";
        return "text-red-500 bg-red-100";
    };

    // Calculate position for gauge (0 to 100%)
    // Range roughly: 15 to 40
    // 15 -> 0%, 40 -> 100%
    const bmiVal = result?.bmi || 0;
    const pxPos = Math.min(Math.max(((bmiVal - 15) / (40 - 15)) * 100, 0), 100);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                            Adult BMI Calculator
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Calculate your Body Mass Index (BMI) to check if you
                            are in a healthy weight range tailored to your
                            height.
                        </p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    {/* Unit Toggle */}
                    <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg mb-8">
                        <button
                            onClick={() => toggleUnit("imperial")}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                unit === "imperial"
                                    ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                            }`}
                        >
                            Imperial (US)
                        </button>
                        <button
                            onClick={() => toggleUnit("metric")}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                unit === "metric"
                                    ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                            }`}
                        >
                            Metric
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Height Input */}
                        {unit === "imperial" ? (
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" />{" "}
                                    Height
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={heightFt}
                                            onChange={(e) =>
                                                setHeightFt(e.target.value)
                                            }
                                            className="w-full pl-3 pr-8 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                            placeholder="5"
                                        />
                                        <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                            ft
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={heightIn}
                                            onChange={(e) =>
                                                setHeightIn(e.target.value)
                                            }
                                            className="w-full pl-3 pr-8 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                            placeholder="10"
                                        />
                                        <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                            in
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" />{" "}
                                    Height
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={heightCm}
                                        onChange={(e) =>
                                            setHeightCm(e.target.value)
                                        }
                                        className="w-full pl-3 pr-10 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                        placeholder="178"
                                    />
                                    <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                        cm
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Weight Input */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                <Weight className="w-4 h-4 text-brand" /> Weight
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={
                                        unit === "imperial"
                                            ? weightLbs
                                            : weightKg
                                    }
                                    onChange={(e) =>
                                        unit === "imperial"
                                            ? setWeightLbs(e.target.value)
                                            : setWeightKg(e.target.value)
                                    }
                                    className="w-full pl-3 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                    placeholder={
                                        unit === "imperial" ? "160" : "70"
                                    }
                                />
                                <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                    {unit === "imperial" ? "lbs" : "kg"}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCalculate}
                            className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-brand/20 mt-4 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <RefreshCw className="w-5 h-5" /> Calculate BMI
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-8">
                    {result && (
                        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                            <div className="text-center mb-8">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                                    Your BMI Score
                                </p>
                                <div className="inline-flex flex-col items-center">
                                    <span className="text-7xl font-black text-[#0d141b] dark:text-white mb-2">
                                        {result.bmi}
                                    </span>
                                    <span
                                        className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${getCategoryColor(result.category)}`}
                                    >
                                        {result.category}
                                    </span>
                                </div>
                            </div>

                            {/* Gauge Visualization */}
                            <div className="mb-10 relative px-2">
                                {/* Bar */}
                                <div className="h-6 w-full bg-slate-100 dark:bg-slate-800 rounded-full relative overflow-hidden flex">
                                    {/* Underweight < 18.5 (Assuming range 15 to 40 for viz, width ~14%) */}
                                    <div className="w-[14%] bg-blue-400 h-full"></div>
                                    {/* Normal 18.5 - 25 (Diff 6.5, ~26%) */}
                                    <div className="w-[26%] bg-green-400 h-full"></div>
                                    {/* Overweight 25 - 30 (Diff 5, ~20%) */}
                                    <div className="w-[20%] bg-yellow-400 h-full"></div>
                                    {/* Obese > 30 (Remaining ~40%) */}
                                    <div className="flex-1 bg-red-400 h-full"></div>
                                </div>

                                {/* Labels below */}
                                <div className="relative h-6 mt-2 text-xs font-bold text-slate-400">
                                    <span className="absolute left-0">15</span>
                                    <span className="absolute left-[14%] -translate-x-1/2">
                                        18.5
                                    </span>
                                    <span className="absolute left-[40%] -translate-x-1/2">
                                        25
                                    </span>
                                    <span className="absolute left-[60%] -translate-x-1/2">
                                        30
                                    </span>
                                    <span className="absolute right-0">
                                        40+
                                    </span>
                                </div>

                                {/* Indicator */}
                                <div
                                    className="absolute top-0 w-1.5 h-8 bg-[#0d141b] dark:bg-white rounded-full transition-all duration-500 ease-out border-2 border-white dark:border-slate-900 shadow-xl z-10"
                                    style={{
                                        left: `${pxPos}%`,
                                        transform:
                                            "translateX(-50%) translateY(-10%)",
                                    }}
                                ></div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                                    What this means
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                                    A BMI of <strong>{result.bmi}</strong> falls
                                    into the{" "}
                                    <strong>
                                        {result.category.toLowerCase()}
                                    </strong>{" "}
                                    range.
                                    {result.category === "Normal weight"
                                        ? " Great job! Maintaining a healthy weight lowers your risk of serious health issues."
                                        : result.category === "Underweight"
                                          ? " You may be underweight. Consider consulting a healthcare provider to determine the cause and healthy ways to gain weight."
                                          : " Being overweight increases the risk of health issues. Small lifestyle changes like balanced eating and activity can help."}
                                </p>

                                <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-lg border border-brand/10 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                                        <Weight className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">
                                            Healthy Weight Range
                                        </p>
                                        <p className="font-black text-xl text-slate-900 dark:text-white">
                                            {result.healthyWeightRange[0]} -{" "}
                                            {result.healthyWeightRange[1]}{" "}
                                            <span className="text-sm text-slate-400 font-medium">
                                                {unit === "imperial"
                                                    ? "lbs"
                                                    : "kg"}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
