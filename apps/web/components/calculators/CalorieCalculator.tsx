"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    ActivityLevel,
    calculateCalories,
    CalorieResult,
    Gender,
} from "@workspace/health-fitness-engines";
import {
    Activity,
    Flame,
    RefreshCw,
    Ruler,
    Weight,
} from "@/components/content-icons";
import { useState } from "react";

export function CalorieCalculator() {
    const [unit, setUnit] = useState<"metric" | "imperial">("imperial");

    // Inputs
    const [age, setAge] = useState<string>("30");
    const [gender, setGender] = useState<Gender>("male");
    const [activity, setActivity] = useState<ActivityLevel>("moderate");

    // Imperial State
    const [weightLbs, setWeightLbs] = useState<string>("175");
    const [heightFt, setHeightFt] = useState<string>("5");
    const [heightIn, setHeightIn] = useState<string>("10");

    // Metric State
    const [weightKg, setWeightKg] = useState<string>("79.4");
    const [heightCm, setHeightCm] = useState<string>("178");

    // Result
    const [result, setResult] = useState<CalorieResult | null>(() =>
        calculateCalories({
            weight: 175,
            height: 70, // 5ft 10
            age: 30,
            gender: "male",
            activityLevel: "moderate",
            unit: "imperial",
        }),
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
    };

    const handleCalculate = () => {
        let weightVal = 0;
        let heightVal = 0;
        const ageVal = parseInt(age);

        if (unit === "imperial") {
            weightVal = parseFloat(weightLbs);
            const ft = parseFloat(heightFt) || 0;
            const inch = parseFloat(heightIn) || 0;
            heightVal = ft * 12 + inch;
        } else {
            weightVal = parseFloat(weightKg);
            heightVal = parseFloat(heightCm);
        }

        if (weightVal > 0 && heightVal > 0 && ageVal > 0) {
            const res = calculateCalories({
                weight: weightVal,
                height: heightVal,
                age: ageVal,
                gender,
                activityLevel: activity,
                unit,
            });
            setResult(res);
        }
    };

    // Activity Descriptions
    const activityInfo = {
        sedentary: "Little or no exercise",
        light: "Light exercise/sports 1-3 days/week",
        moderate: "Moderate exercise/sports 3-5 days/week",
        active: "Hard exercise/sports 6-7 days/week",
        very_active: "Very hard exercise/physical job & training",
    };

    return (
        <div className="cq-tool">
            <ToolHeader
                title="Calorie Calculator: Maintenance Calories and TDEE"
                intro="Estimate accurately your daily calorie needs for weight maintenance, loss, or gain using the Mifflin-St Jeor formula."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="cq-tool-panel lg:col-span-5">
                    {/* Unit Toggle */}
                    <div className="flex bg-slate-100 p-1 rounded-lg mb-8">
                        <button
                            onClick={() => toggleUnit("imperial")}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                unit === "imperial"
                                    ? "bg-white text-brand shadow-sm"
                                    : "text-cq-text-muted hover:text-cq-text"
                            }`}
                        >
                            Imperial (US)
                        </button>
                        <button
                            onClick={() => toggleUnit("metric")}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                unit === "metric"
                                    ? "bg-white text-brand shadow-sm"
                                    : "text-cq-text-muted hover:text-cq-text"
                            }`}
                        >
                            Metric
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Gender & Age */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-cq-text uppercase tracking-wider">
                                    Gender
                                </label>
                                <div className="flex bg-slate-100 p-1 rounded-lg">
                                    <button
                                        onClick={() => setGender("male")}
                                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                            gender === "male"
                                                ? "bg-white text-brand shadow-sm"
                                                : "text-cq-text-muted"
                                        }`}
                                    >
                                        Male
                                    </button>
                                    <button
                                        onClick={() => setGender("female")}
                                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                            gender === "female"
                                                ? "bg-white text-brand shadow-sm"
                                                : "text-cq-text-muted"
                                        }`}
                                    >
                                        Female
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="calorie-age" className="text-sm font-bold text-cq-text uppercase tracking-wider">
                                    Age
                                </label>
                                <input
 id="calorie-age"
                                    type="number"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    className="cq-tool-input"
                                />
                            </div>
                        </div>

                        {/* Height Input */}
                        {unit === "imperial" ? (
                            <div className="space-y-3">
                                <label htmlFor="calorie-height" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" />{" "}
                                    Height
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <input
 id="calorie-height"
                                            type="number"
                                            value={heightFt}
                                            onChange={(e) =>
                                                setHeightFt(e.target.value)
                                            }
                                            className="cq-tool-input pl-3 pr-8"
                                            placeholder="5"
                                        />
                                        <span className="absolute right-3 top-3.5 text-cq-text-muted font-bold text-sm">
                                            ft
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <input aria-label="Height (inches)"
                                            type="number"
                                            value={heightIn}
                                            onChange={(e) =>
                                                setHeightIn(e.target.value)
                                            }
                                            className="cq-tool-input pl-3 pr-8"
                                            placeholder="10"
                                        />
                                        <span className="absolute right-3 top-3.5 text-cq-text-muted font-bold text-sm">
                                            in
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <label htmlFor="calorie-height-2" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                    <Ruler className="w-4 h-4 text-brand" />{" "}
                                    Height
                                </label>
                                <div className="relative">
                                    <input
 id="calorie-height-2"
                                        type="number"
                                        value={heightCm}
                                        onChange={(e) =>
                                            setHeightCm(e.target.value)
                                        }
                                        className="cq-tool-input pl-3 pr-10"
                                        placeholder="178"
                                    />
                                    <span className="absolute right-3 top-3.5 text-cq-text-muted font-bold text-sm">
                                        cm
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Weight Input */}
                        <div className="space-y-3">
                            <label htmlFor="calorie-weight" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                <Weight className="w-4 h-4 text-brand" /> Weight
                            </label>
                            <div className="relative">
                                <input
 id="calorie-weight"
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
                                    className="cq-tool-input pl-3 pr-12"
                                    placeholder={
                                        unit === "imperial" ? "160" : "70"
                                    }
                                />
                                <span className="absolute right-3 top-3.5 text-cq-text-muted font-bold text-sm">
                                    {unit === "imperial" ? "lbs" : "kg"}
                                </span>
                            </div>
                        </div>

                        {/* Activity Level */}
                        <div className="space-y-3">
                            <label htmlFor="calorie-activity-value" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                <Activity className="w-4 h-4 text-brand" />{" "}
                                Activity Value
                            </label>
                            <select
 id="calorie-activity-value"
                                value={activity}
                                onChange={(e) =>
                                    setActivity(e.target.value as ActivityLevel)
                                }
                                className="cq-tool-input"
                            >
                                <option value="sedentary">
                                    Sedentary (Little/no exercise)
                                </option>
                                <option value="light">
                                    Lightly Active (1-3 days/week)
                                </option>
                                <option value="moderate">
                                    Moderately Active (3-5 days/week)
                                </option>
                                <option value="active">
                                    Active (6-7 days/week)
                                </option>
                                <option value="very_active">
                                    Very Active (Physical job/training)
                                </option>
                            </select>
                            <p className="text-xs text-cq-text-muted pl-1">
                                {activityInfo[activity]}
                            </p>
                        </div>

                        <button
                            onClick={handleCalculate}
                            className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-brand/20 mt-4 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <RefreshCw className="w-5 h-5" /> Calculate Calories
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-8">
                    {result && (
                        <div className="cq-tool-result">
                            <div className="text-center mb-10">
                                <p className="text-sm font-bold text-cq-text-muted uppercase tracking-widest mb-4">
                                    Daily Maintenance Calories
                                </p>
                                <div className="inline-flex items-center justify-center gap-3">
                                    <Flame className="w-10 h-10 text-brand animate-pulse" />
                                    <span className="text-7xl font-black text-cq-text">
                                        {result.tdee.toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-cq-text-muted mt-2">
                                    Calories / day to maintain current weight
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Weight Loss Card */}
                                <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                                    <h2 className="text-lg font-bold text-green-700 mb-4 flex items-center gap-2">
                                        Weight Loss
                                    </h2>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-cq-text-muted">
                                                Mild loss (0.5 lb/wk)
                                            </span>
                                            <span className="font-black text-cq-text">
                                                {result.goals.mildWeightLoss.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-green-600">
                                            <span className="text-sm font-bold">
                                                Weight loss (1 lb/wk)
                                            </span>
                                            <span className="font-black text-lg">
                                                {result.goals.weightLoss.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-cq-text-muted">
                                                Extreme loss (2 lb/wk)
                                            </span>
                                            <span className="font-black text-cq-text">
                                                {result.goals.extremeWeightLoss.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Weight Gain Card */}
                                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                                    <h2 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">
                                        Weight Gain
                                    </h2>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-cq-text-muted">
                                                Mild gain (0.5 lb/wk)
                                            </span>
                                            <span className="font-black text-cq-text">
                                                {result.goals.mildWeightGain.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-blue-600">
                                            <span className="text-sm font-bold">
                                                Weight gain (1 lb/wk)
                                            </span>
                                            <span className="font-black text-lg">
                                                {result.goals.weightGain.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-cq-text-muted">
                                                Fast gain (2 lb/wk)
                                            </span>
                                            <span className="font-black text-cq-text">
                                                {result.goals.fastWeightGain.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-cq-text-muted">
                                        Stats
                                    </span>
                                </div>
                                <div className="flex items-center gap-8 text-sm">
                                    <div>
                                        <span className="text-cq-text-muted mr-2">
                                            BMR:
                                        </span>
                                        <span className="font-bold">
                                            {result.bmr.toLocaleString()} kcal
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-cq-text-muted mr-2">
                                            TDEE:
                                        </span>
                                        <span className="font-bold">
                                            {result.tdee.toLocaleString()} kcal
                                        </span>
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
