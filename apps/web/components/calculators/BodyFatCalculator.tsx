"use client";

import { calculateBodyFat } from "@workspace/health-fitness-engines";
import {
    Activity,
    ArrowLeft,
    ChevronDown,
    ChevronUp,
    Dumbbell,
    Info,
    PieChart,
    RotateCcw,
    User,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

type Gender = "male" | "female";
type UnitSystem = "metric" | "imperial";

export function BodyFatCalculator() {
    const [gender, setGender] = useState<Gender>("male");
    const [unit, setUnit] = useState<UnitSystem>("imperial");

    // Core Inputs
    const [age, setAge] = useState<string>("25");
    const [weight, setWeight] = useState<string>("175");
    const [heightFt, setHeightFt] = useState<string>("5");
    const [heightIn, setHeightIn] = useState<string>("10");
    const [heightCm, setHeightCm] = useState<string>("178");

    // Measurements
    const [neck, setNeck] = useState<string>("15");
    const [waist, setWaist] = useState<string>("34");
    const [hip, setHip] = useState<string>("38");

    const [showComparison, setShowComparison] = useState(false);

    const handleReset = () => {
        setGender("male");
        setAge("25");
        if (unit === "imperial") {
            setWeight("175");
            setHeightFt("5");
            setHeightIn("10");
            setNeck("15");
            setWaist("34");
            setHip("38");
        } else {
            setWeight("80");
            setHeightCm("178");
            setNeck("38");
            setWaist("86");
            setHip("96");
        }
    };

    const toggleUnit = (newUnit: UnitSystem) => {
        if (newUnit === unit) return;

        if (newUnit === "metric") {
            // Imperial to Metric
            const lbs = parseFloat(weight) || 0;
            const ft = parseFloat(heightFt) || 0;
            const in_ = parseFloat(heightIn) || 0;
            const neck_ = parseFloat(neck) || 0;
            const waist_ = parseFloat(waist) || 0;
            const hip_ = parseFloat(hip) || 0;

            setWeight((lbs * 0.453592).toFixed(1));
            setHeightCm(((ft * 12 + in_) * 2.54).toFixed(1));
            setNeck((neck_ * 2.54).toFixed(1));
            setWaist((waist_ * 2.54).toFixed(1));
            setHip((hip_ * 2.54).toFixed(1));
        } else {
            // Metric to Imperial
            const kg = parseFloat(weight) || 0;
            const cm = parseFloat(heightCm) || 0;
            const neck_ = parseFloat(neck) || 0;
            const waist_ = parseFloat(waist) || 0;
            const hip_ = parseFloat(hip) || 0;

            setWeight((kg / 0.453592).toFixed(1));
            const totalInches = cm / 2.54;
            setHeightFt(Math.floor(totalInches / 12).toString());
            setHeightIn((totalInches % 12).toFixed(0));
            setNeck((neck_ / 2.54).toFixed(1));
            setWaist((waist_ / 2.54).toFixed(1));
            setHip((hip_ / 2.54).toFixed(1));
        }
        setUnit(newUnit);
    };

    const result = useMemo(() => {
        try {
            const w = parseFloat(weight);
            const h =
                unit === "imperial"
                    ? parseFloat(heightFt) * 12 + parseFloat(heightIn)
                    : parseFloat(heightCm);
            const n = parseFloat(neck);
            const wa = parseFloat(waist);
            const hi = gender === "female" ? parseFloat(hip) : undefined;

            if (isNaN(w) || isNaN(h) || isNaN(n) || isNaN(wa)) return null;
            if (gender === "female" && isNaN(hi as number)) return null;

            return calculateBodyFat({
                gender,
                height: h,
                weight: w,
                neck: n,
                waist: wa,
                hip: hi,
                unit,
            });
        } catch {
            return null;
        }
    }, [gender, weight, heightFt, heightIn, heightCm, neck, waist, hip, unit]);

    const getProgessColor = (bf: number) => {
        if (gender === "male") {
            if (bf < 6)
                return "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]";
            if (bf < 14)
                return "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]";
            if (bf < 18)
                return "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]";
            if (bf < 25)
                return "bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]";
            return "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]";
        } else {
            if (bf < 14)
                return "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]";
            if (bf < 21)
                return "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]";
            if (bf < 25)
                return "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]";
            if (bf < 32)
                return "bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]";
            return "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]";
        }
    };

    const getGaugePosition = (bf: number) => {
        // Range: 2% to 45%
        const min = 2;
        const max = 45;
        const pos = ((bf - min) / (max - min)) * 100;
        return Math.min(Math.max(pos, 0), 100);
    };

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
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
                            Navy Body Fat{" "}
                            <span className="text-brand">Percentage</span>{" "}
                            Calculator
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                            Estimate your body composition using the U.S. Navy
                            Method—one of the most accurate tape-measure
                            techniques for tracking fat and lean mass.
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
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 md:p-10 shadow-sm transition-all hover:shadow-md">
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl mb-10">
                            <button
                                onClick={() => toggleUnit("imperial")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                    unit === "imperial"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                Imperial
                            </button>
                            <button
                                onClick={() => toggleUnit("metric")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                    unit === "metric"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                Metric
                            </button>
                        </div>

                        <div className="space-y-8">
                            {/* Gender & Age Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                                        Gender
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            onClick={() => setGender("male")}
                                            className={`py-3 rounded-xl border-2 transition-all font-bold text-sm ${
                                                gender === "male"
                                                    ? "border-brand bg-brand/5 text-brand"
                                                    : "border-slate-100 dark:border-slate-800 text-slate-400"
                                            }`}
                                        >
                                            Male
                                        </button>
                                        <button
                                            onClick={() => setGender("female")}
                                            className={`py-3 rounded-xl border-2 transition-all font-bold text-sm ${
                                                gender === "female"
                                                    ? "border-brand bg-brand/5 text-brand"
                                                    : "border-slate-100 dark:border-slate-800 text-slate-400"
                                            }`}
                                        >
                                            Female
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                                        Age
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            value={age}
                                            onChange={(e) =>
                                                setAge(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                            placeholder="25"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Weight & Height */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                                        Weight (
                                        {unit === "imperial" ? "lbs" : "kg"})
                                    </label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) =>
                                            setWeight(e.target.value)
                                        }
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                        placeholder={
                                            unit === "imperial" ? "175" : "80"
                                        }
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                                        Height
                                    </label>
                                    {unit === "imperial" ? (
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    value={heightFt}
                                                    onChange={(e) =>
                                                        setHeightFt(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-3 outline-none transition-all font-bold text-lg"
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400">
                                                    FT
                                                </span>
                                            </div>
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    value={heightIn}
                                                    onChange={(e) =>
                                                        setHeightIn(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-3 outline-none transition-all font-bold text-lg"
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400">
                                                    IN
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <input
                                                type="number"
                                                value={heightCm}
                                                onChange={(e) =>
                                                    setHeightCm(e.target.value)
                                                }
                                                className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400">
                                                CM
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <hr className="border-slate-100 dark:border-slate-800" />

                            {/* Tape Measure Section */}
                            <div className="space-y-6">
                                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-brand" />
                                    Measurements (
                                    {unit === "imperial" ? "in" : "cm"})
                                </h3>

                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center px-1">
                                            <label className="text-xs font-bold text-slate-500">
                                                Neck
                                            </label>
                                            <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full uppercase">
                                                Narrowest part
                                            </span>
                                        </div>
                                        <input
                                            type="number"
                                            value={neck}
                                            onChange={(e) =>
                                                setNeck(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center px-1">
                                            <label className="text-xs font-bold text-slate-500">
                                                Waist
                                            </label>
                                            <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full uppercase">
                                                At Naval
                                            </span>
                                        </div>
                                        <input
                                            type="number"
                                            value={waist}
                                            onChange={(e) =>
                                                setWaist(e.target.value)
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                        />
                                    </div>

                                    {gender === "female" && (
                                        <div className="space-y-2 animate-in fade-in slide-in-from-top-4">
                                            <div className="flex justify-between items-center px-1">
                                                <label className="text-xs font-bold text-slate-500">
                                                    Hip
                                                </label>
                                                <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full uppercase">
                                                    Widest part
                                                </span>
                                            </div>
                                            <input
                                                type="number"
                                                value={hip}
                                                onChange={(e) =>
                                                    setHip(e.target.value)
                                                }
                                                className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-brand dark:focus:border-brand rounded-xl py-3 px-4 outline-none transition-all font-bold text-lg"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-4xl p-8 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/20 rounded-full translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-1000"></div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-white/10 p-3 rounded-2xl">
                                <Info className="w-5 h-5 text-brand" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">
                                    Measuring Tip
                                </h4>
                                <p className="text-slate-400 text-xs leading-relaxed">
                                    Measure in the morning before eating. Pull
                                    the tape measure snug but don&apos;t
                                    compress the skin. Repeat 3 times and use
                                    the average.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-7 space-y-6">
                    {result ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Main BF Card */}
                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-10 shadow-sm overflow-hidden relative">
                                <div className="absolute top-0 right-0 py-4 px-8 bg-slate-50 dark:bg-slate-800/50 rounded-bl-4xl border-l border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">
                                        Category
                                    </span>
                                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase italic">
                                        {result.category}
                                    </span>
                                </div>

                                <div className="mb-10 mt-4">
                                    <p className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-4">
                                        Body Fat Percentage
                                    </p>
                                    <div className="flex items-baseline gap-2">
                                        <span
                                            className={`text-8xl font-black tabular-nums transition-colors duration-500 ${
                                                result.category === "Obese"
                                                    ? "text-red-500"
                                                    : "text-slate-900 dark:text-white"
                                            }`}
                                        >
                                            {result.bodyFatPercentage}
                                        </span>
                                        <span className="text-4xl font-black text-brand italic">
                                            %
                                        </span>
                                    </div>
                                </div>

                                {/* Custom Gauge */}
                                <div className="space-y-3">
                                    <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full flex overflow-hidden relative">
                                        {/* Visual Segments (roughly based on ranges) */}
                                        <div
                                            className="h-full w-[15%] bg-blue-500/20"
                                            title="Essential Fat"
                                        ></div>
                                        <div
                                            className="h-full w-[15%] bg-emerald-500/20"
                                            title="Athletes"
                                        ></div>
                                        <div
                                            className="h-full w-[15%] bg-green-500/20"
                                            title="Fitness"
                                        ></div>
                                        <div
                                            className="h-full w-[20%] bg-yellow-500/20"
                                            title="Average"
                                        ></div>
                                        <div
                                            className="h-full flex-1 bg-red-500/20"
                                            title="Obese"
                                        ></div>

                                        {/* Dynamic Indicator */}
                                        <div
                                            className={`absolute top-0 h-full w-2 rounded-full transition-all duration-1000 ease-out border-2 border-white dark:border-slate-900 ${getProgessColor(result.bodyFatPercentage)}`}
                                            style={{
                                                left: `${getGaugePosition(result.bodyFatPercentage)}%`,
                                                transform: "translateX(-50%)",
                                            }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between px-1">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                            Essential
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                            Athletic
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                            Fitness
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                            Average
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                            Obese
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Masses Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 group transition-all hover:bg-white dark:hover:bg-slate-800/80">
                                    <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <Activity className="w-6 h-6 text-red-500" />
                                    </div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                        Fat Mass
                                    </p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                                            {unit === "imperial"
                                                ? (
                                                      result.fatMass / 0.453592
                                                  ).toFixed(1)
                                                : result.fatMass}
                                        </span>
                                        <span className="text-sm font-bold text-slate-400">
                                            {unit === "imperial" ? "lbs" : "kg"}
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 group transition-all hover:bg-white dark:hover:bg-slate-800/80">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <Dumbbell className="w-6 h-6 text-emerald-500" />
                                    </div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                        Lean Mass
                                    </p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                                            {unit === "imperial"
                                                ? (
                                                      result.leanMass / 0.453592
                                                  ).toFixed(1)
                                                : result.leanMass}
                                        </span>
                                        <span className="text-sm font-bold text-slate-400">
                                            {unit === "imperial" ? "lbs" : "kg"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Insights Toggle */}
                            <div className="space-y-4">
                                <button
                                    onClick={() =>
                                        setShowComparison(!showComparison)
                                    }
                                    className="w-full flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-bold text-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <PieChart className="text-brand w-5 h-5" />
                                        Standard Fat Ranges for{" "}
                                        {gender === "male" ? "Men" : "Women"}
                                    </div>
                                    {showComparison ? (
                                        <ChevronUp />
                                    ) : (
                                        <ChevronDown />
                                    )}
                                </button>

                                {showComparison && (
                                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl overflow-hidden animate-in slide-in-from-top-4 duration-300 p-8">
                                        <div className="space-y-6">
                                            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                                                    <span className="text-sm text-slate-500">
                                                        Essential Fat
                                                    </span>
                                                    <span className="text-sm font-bold text-blue-500">
                                                        {gender === "male"
                                                            ? "2-5%"
                                                            : "10-13%"}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                                                    <span className="text-sm text-slate-500">
                                                        Athletes
                                                    </span>
                                                    <span className="text-sm font-bold text-emerald-500">
                                                        {gender === "male"
                                                            ? "6-13%"
                                                            : "14-20%"}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                                                    <span className="text-sm text-slate-500">
                                                        Fitness
                                                    </span>
                                                    <span className="text-sm font-bold text-green-500">
                                                        {gender === "male"
                                                            ? "14-17%"
                                                            : "21-24%"}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                                                    <span className="text-sm text-slate-500">
                                                        Average
                                                    </span>
                                                    <span className="text-sm font-bold text-yellow-500">
                                                        {gender === "male"
                                                            ? "18-24%"
                                                            : "25-31%"}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                                                    <span className="text-sm text-slate-500">
                                                        Obese
                                                    </span>
                                                    <span className="text-sm font-bold text-red-500">
                                                        {gender === "male"
                                                            ? "25%+"
                                                            : "32%+"}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-[10px] text-slate-400 italic">
                                                Reference: American Council on
                                                Exercise (ACE) guidelines.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-4xl opacity-50">
                            <User className="w-16 h-16 text-slate-300 mb-6" />
                            <p className="text-2xl font-black text-slate-400 italic">
                                Enter measurements to reveal composition
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
