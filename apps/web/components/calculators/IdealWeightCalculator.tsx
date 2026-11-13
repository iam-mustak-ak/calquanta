"use client";

import { calculateIdealWeight, IdealWeightResult } from "@workspace/health-fitness-engines";
import { ArrowLeft, RefreshCw, Ruler, Weight, Info, ShieldAlert } from "@/components/content-icons";
import Link from "next/link";
import { useState, useEffect } from "react";

export function IdealWeightCalculator() {
    const [gender, setGender] = useState<"male" | "female">("male");
    const [unit, setUnit] = useState<"metric" | "imperial">("imperial");

    // Imperial inputs
    const [heightFt, setHeightFt] = useState<string>("5");
    const [heightIn, setHeightIn] = useState<string>("9");
    const [weightLbs, setWeightLbs] = useState<string>(""); // optional current weight
    const [wristIn, setWristIn] = useState<string>(""); // optional wrist size

    // Metric inputs
    const [heightCm, setHeightCm] = useState<string>("175");
    const [weightKg, setWeightKg] = useState<string>(""); // optional current weight
    const [wristCm, setWristCm] = useState<string>(""); // optional wrist size

    // Frame size configuration
    const [frameSelection, setFrameSelection] = useState<"small" | "medium" | "large" | "wrist">("medium");

    // Calculation result state
    const [result, setResult] = useState<IdealWeightResult | null>(null);

    // Initial calculation on load
    useEffect(() => {
        handleCalculate();
    }, []);

    // Perform conversion when toggle changes
    const toggleUnit = (newUnit: "metric" | "imperial") => {
        if (newUnit === unit) return;

        if (newUnit === "imperial") {
            // cm -> ft/in
            const cm = parseFloat(heightCm) || 0;
            if (cm > 0) {
                const totalInches = cm / 2.54;
                setHeightFt(Math.floor(totalInches / 12).toString());
                setHeightIn(Math.round(totalInches % 12).toString());
            }
            // kg -> lbs
            const kg = parseFloat(weightKg) || 0;
            if (kg > 0) {
                setWeightLbs((kg * 2.20462).toFixed(1));
            }
            // wrist cm -> in
            const wCm = parseFloat(wristCm) || 0;
            if (wCm > 0) {
                setWristIn((wCm / 2.54).toFixed(2));
            }
        } else {
            // ft/in -> cm
            const ft = parseFloat(heightFt) || 0;
            const inch = parseFloat(heightIn) || 0;
            const totalInches = ft * 12 + inch;
            if (totalInches > 0) {
                setHeightCm(Math.round(totalInches * 2.54).toString());
            }
            // lbs -> kg
            const lbs = parseFloat(weightLbs) || 0;
            if (lbs > 0) {
                setWeightKg((lbs / 2.20462).toFixed(1));
            }
            // wrist in -> cm
            const wIn = parseFloat(wristIn) || 0;
            if (wIn > 0) {
                setWristCm((wIn * 2.54).toFixed(1));
            }
        }
        setUnit(newUnit);
    };

    const handleCalculate = () => {
        let heightVal = 0;
        let wristVal: number | undefined = undefined;

        if (unit === "imperial") {
            const ft = parseFloat(heightFt) || 0;
            const inch = parseFloat(heightIn) || 0;
            heightVal = ft * 12 + inch;
            if (frameSelection === "wrist") {
                wristVal = parseFloat(wristIn) || undefined;
            }
        } else {
            heightVal = parseFloat(heightCm) || 0;
            if (frameSelection === "wrist") {
                wristVal = parseFloat(wristCm) || undefined;
            }
        }

        if (heightVal > 0) {
            const res = calculateIdealWeight({
                gender,
                height: heightVal,
                unit,
                frameSize: frameSelection !== "wrist" ? frameSelection : undefined,
                wristSize: wristVal,
            });
            setResult(res);
        }
    };

    // Recalculate when gender or frame selection changes to feel responsive
    useEffect(() => {
        handleCalculate();
    }, [gender, frameSelection]);

    // Format weights for display
    const formatWeight = (kg: number, lbs: number) => {
        return unit === "imperial"
            ? `${lbs} lbs (${kg} kg)`
            : `${kg} kg (${lbs} lbs)`;
    };

    // Calculate current weight vs ideal weight comparisons
    const currentWeightVal = unit === "imperial" ? parseFloat(weightLbs) : parseFloat(weightKg);
    const hasCurrentWeight = !isNaN(currentWeightVal) && currentWeightVal > 0;

    let weightDifferenceStr = "";
    let differenceClass = "";
    let deviationType: "under" | "over" | "normal" = "normal";

    if (hasCurrentWeight && result) {
        const idealLbs = result.average.valueLbs;
        const idealKg = result.average.value;

        const currentLbs = unit === "imperial" ? currentWeightVal : currentWeightVal * 2.20462;
        const diffLbs = currentLbs - idealLbs;
        const diffKg = diffLbs / 2.20462;

        const diffLbsFormatted = Math.abs(diffLbs).toFixed(1);
        const diffKgFormatted = Math.abs(diffKg).toFixed(1);
        const diffStr = unit === "imperial" ? `${diffLbsFormatted} lbs` : `${diffKgFormatted} kg`;

        // Check if weight is within healthy BMI limits
        const currentKg = unit === "imperial" ? currentWeightVal / 2.20462 : currentWeightVal;
        const bmiRangeMinKg = result.healthyBmiRange.min.value;
        const bmiRangeMaxKg = result.healthyBmiRange.max.value;

        if (currentKg < bmiRangeMinKg) {
            deviationType = "under";
            weightDifferenceStr = `You are ${diffStr} below your average ideal weight (below healthy BMI range).`;
            differenceClass = "text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900";
        } else if (currentKg > bmiRangeMaxKg) {
            deviationType = "over";
            weightDifferenceStr = `You are ${diffStr} above your average ideal weight (above healthy BMI range).`;
            differenceClass = "text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900";
        } else {
            deviationType = "normal";
            const diffPrefix = diffLbs > 0 ? "above" : "below";
            weightDifferenceStr = `You are within the healthy BMI weight range! (${diffStr} ${diffPrefix} your average ideal weight of ${unit === "imperial" ? `${idealLbs} lbs` : `${idealKg} kg`}).`;
            differenceClass = "text-green-500 dark:text-green-400 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900";
        }
    }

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
                            Ideal Body Weight Calculator
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Compute your ideal body weight based on scientific formulas (Devine, Robinson, Miller, and Hamwi) and customize results according to your frame size.
                        </p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Inputs Column */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    <div className="space-y-6">
                        {/* Gender selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                Gender
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setGender("male")}
                                    className={`py-3 rounded-lg border-2 font-bold text-sm transition-all ${
                                        gender === "male"
                                            ? "border-blue-500 bg-blue-50/50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-400"
                                            : "border-slate-100 hover:border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
                                    }`}
                                >
                                    Male
                                </button>
                                <button
                                    onClick={() => setGender("female")}
                                    className={`py-3 rounded-lg border-2 font-bold text-sm transition-all ${
                                        gender === "female"
                                            ? "border-rose-500 bg-rose-50/50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-400"
                                            : "border-slate-100 hover:border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
                                    }`}
                                >
                                    Female
                                </button>
                            </div>
                        </div>

                        {/* Unit Toggle */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                Measurement Unit
                            </label>
                            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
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
                                    Metric (kg/cm)
                                </button>
                            </div>
                        </div>

                        {/* Height Input */}
                        {unit === "imperial" ? (
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" /> Height
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={heightFt}
                                            onChange={(e) => setHeightFt(e.target.value)}
                                            className="w-full pl-3 pr-8 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                            placeholder="5"
                                            min="1"
                                            max="8"
                                        />
                                        <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                            ft
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={heightIn}
                                            onChange={(e) => setHeightIn(e.target.value)}
                                            className="w-full pl-3 pr-8 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                            placeholder="9"
                                            min="0"
                                            max="11"
                                        />
                                        <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                            in
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" /> Height
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={heightCm}
                                        onChange={(e) => setHeightCm(e.target.value)}
                                        className="w-full pl-3 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                        placeholder="175"
                                        min="30"
                                        max="250"
                                    />
                                    <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                        cm
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Optional Current Weight Input */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                <Weight className="w-4 h-4 text-brand" /> Current Weight <span className="text-slate-400 text-xs font-normal lowercase">(optional)</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={unit === "imperial" ? weightLbs : weightKg}
                                    onChange={(e) => unit === "imperial" ? setWeightLbs(e.target.value) : setWeightKg(e.target.value)}
                                    className="w-full pl-3 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                    placeholder={unit === "imperial" ? "e.g. 165" : "e.g. 75"}
                                    min="0"
                                />
                                <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">
                                    {unit === "imperial" ? "lbs" : "kg"}
                                </span>
                            </div>
                        </div>

                        {/* Body Frame Size Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                Body Frame Size
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-100 dark:border-slate-800">
                                <button
                                    onClick={() => setFrameSelection("small")}
                                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                                        frameSelection === "small"
                                            ? "bg-white dark:bg-slate-750 text-brand shadow-sm border border-brand/10"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    }`}
                                >
                                    Small
                                </button>
                                <button
                                    onClick={() => setFrameSelection("medium")}
                                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                                        frameSelection === "medium"
                                            ? "bg-white dark:bg-slate-750 text-brand shadow-sm border border-brand/10"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    }`}
                                >
                                    Medium
                                </button>
                                <button
                                    onClick={() => setFrameSelection("large")}
                                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                                        frameSelection === "large"
                                            ? "bg-white dark:bg-slate-750 text-brand shadow-sm border border-brand/10"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    }`}
                                >
                                    Large
                                </button>
                                <button
                                    onClick={() => setFrameSelection("wrist")}
                                    className={`py-2 text-xs font-bold rounded-md transition-all ${
                                        frameSelection === "wrist"
                                            ? "bg-white dark:bg-slate-750 text-brand shadow-sm border border-brand/10"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    }`}
                                >
                                    By Wrist
                                </button>
                            </div>
                        </div>

                        {/* Wrist size input if Selected */}
                        {frameSelection === "wrist" && (
                            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-100 dark:border-slate-800 space-y-3">
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal flex items-start gap-1.5">
                                    <Info className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                                    <span>
                                        Skeletal frame size affects ideal weight limits (Small: -10%, Large: +10%). Measure the circumference of your wrist at its narrowest point, just below the bone.
                                    </span>
                                </p>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                        Wrist Circumference
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            step="0.05"
                                            value={unit === "imperial" ? wristIn : wristCm}
                                            onChange={(e) => {
                                                if (unit === "imperial") {
                                                    setWristIn(e.target.value);
                                                } else {
                                                    setWristCm(e.target.value);
                                                }
                                            }}
                                            onBlur={handleCalculate}
                                            className="w-full pl-3 pr-12 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold"
                                            placeholder={unit === "imperial" ? "e.g. 6.5" : "e.g. 16.5"}
                                            min="0"
                                        />
                                        <span className="absolute right-3 top-2 text-slate-400 font-bold text-xs">
                                            {unit === "imperial" ? "in" : "cm"}
                                        </span>
                                    </div>
                                </div>
                                {result && (
                                    <div className="text-xs font-bold text-brand bg-brand/5 p-2 rounded text-center capitalize">
                                        Calculated Frame: {result.frameSizeUsed} Frame
                                    </div>
                                )}
                            </div>
                        )}

                        <button
                            onClick={handleCalculate}
                            className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-brand/20 mt-4 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <RefreshCw className="w-5 h-5" /> Calculate Ideal Weight
                        </button>
                    </div>
                </div>

                {/* Results Column */}
                <div className="lg:col-span-7 space-y-6">
                    {result ? (
                        <div className="space-y-6">
                            {/* Main result panel */}
                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                                <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-850">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                                        Average Ideal Weight
                                    </p>
                                    <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                                        {unit === "imperial" 
                                            ? `${result.average.valueLbs} lbs` 
                                            : `${result.average.value} kg`}
                                    </h2>
                                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                        Equivalent to {unit === "imperial" ? `${result.average.value} kg` : `${result.average.valueLbs} lbs`}
                                    </p>
                                    {result.frameSizeUsed !== "medium" && (
                                        <div className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand capitalize">
                                            Adjusted for {result.frameSizeUsed} body frame size
                                        </div>
                                    )}
                                </div>

                                {/* Comparison message for Current Weight */}
                                {hasCurrentWeight && weightDifferenceStr && (
                                    <div className={`p-4 rounded-xl border font-medium text-sm leading-relaxed text-center ${differenceClass}`}>
                                        {weightDifferenceStr}
                                    </div>
                                )}

                                {/* Healthy weight range (BMI) */}
                                <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                                        <Info className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">
                                            Healthy BMI Weight Range (18.5 - 24.9)
                                        </p>
                                        <p className="font-extrabold text-lg text-slate-900 dark:text-white">
                                            {formatWeight(result.healthyBmiRange.min.value, result.healthyBmiRange.min.valueLbs)} - {formatWeight(result.healthyBmiRange.max.value, result.healthyBmiRange.max.valueLbs)}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-0.5 leading-normal">
                                            Based on World Health Organization standards for your height.
                                        </p>
                                    </div>
                                </div>

                                {/* Disclaimer for heights under 5 feet */}
                                {result.isHeightUnderLimit && (
                                    <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-900/30 flex gap-3 text-amber-700 dark:text-amber-400 text-sm leading-normal">
                                        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="font-bold block mb-1">Height Below 5 Feet (152.4 cm)</strong>
                                            Traditional Ideal Body Weight (IBW) formulas are optimized for heights of 5 feet and above. The calculations shown here represent linear deductions, which are less medically validated. Please refer to the **Healthy BMI Weight Range** above as the primary metric.
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Detailed breakdown by formulas */}
                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-850 pb-3">
                                    Breakdown by Formula
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Devine */}
                                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 space-y-1">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                            Devine Formula (1974)
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {unit === "imperial" 
                                                ? `${result.devine.valueLbs} lbs` 
                                                : `${result.devine.value} kg`}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Equivalent to {unit === "imperial" ? `${result.devine.value} kg` : `${result.devine.valueLbs} lbs`}
                                        </p>
                                    </div>

                                    {/* Robinson */}
                                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 space-y-1">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                            Robinson Formula (1983)
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {unit === "imperial" 
                                                ? `${result.robinson.valueLbs} lbs` 
                                                : `${result.robinson.value} kg`}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Equivalent to {unit === "imperial" ? `${result.robinson.value} kg` : `${result.robinson.valueLbs} lbs`}
                                        </p>
                                    </div>

                                    {/* Miller */}
                                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 space-y-1">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                            Miller Formula (1983)
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {unit === "imperial" 
                                                ? `${result.miller.valueLbs} lbs` 
                                                : `${result.miller.value} kg`}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Equivalent to {unit === "imperial" ? `${result.miller.value} kg` : `${result.miller.valueLbs} lbs`}
                                        </p>
                                    </div>

                                    {/* Hamwi */}
                                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 space-y-1">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                            Hamwi Formula (1964)
                                        </p>
                                        <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                                            {unit === "imperial" 
                                                ? `${result.hamwi.valueLbs} lbs` 
                                                : `${result.hamwi.value} kg`}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Equivalent to {unit === "imperial" ? `${result.hamwi.value} kg` : `${result.hamwi.valueLbs} lbs`}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-8 text-center text-[#4c739a] dark:text-slate-400 font-bold">
                            Please enter a valid height to display calculations.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
