"use client";

import { useState } from "react";
import { calculateBmr, type ActivityLevel, type Gender } from "@workspace/health-fitness-engines";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num } from "@/components/tools/ToolUi";

const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
    sedentary: "Sedentary (little or no exercise)",
    light: "Light (1–3 days a week)",
    moderate: "Moderate (3–5 days a week)",
    active: "Active (6–7 days a week)",
    very_active: "Very active (physical job or 2× a day)",
};

export function BmrCalculator() {
    const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
    const [gender, setGender] = useState<Gender>("female");
    const [age, setAge] = useState("35");
    const [weightLbs, setWeightLbs] = useState("150");
    const [heightFt, setHeightFt] = useState("5");
    const [heightIn, setHeightIn] = useState("5");
    const [weightKg, setWeightKg] = useState("68");
    const [heightCm, setHeightCm] = useState("165");
    const [bodyFat, setBodyFat] = useState("");

    const weight = unit === "imperial" ? num(weightLbs) : num(weightKg);
    const height = unit === "imperial" ? (num(heightFt) ?? 0) * 12 + (num(heightIn) ?? 0) : num(heightCm);
    const years = num(age);
    const bf = num(bodyFat);
    const valid = weight !== null && weight > 0 && height !== null && height > 0 && years !== null && years >= 15 && years <= 100;

    const r = valid
        ? calculateBmr({ weight: weight!, height: height!, age: years!, gender, unit, bodyFatPercent: bf !== null && bf > 0 && bf < 70 ? bf : undefined })
        : null;
    const kcal = (n: number) => `${n.toLocaleString("en-US")} kcal/day`;

    return (
        <ToolFrame
            title="BMR Calculator"
            intro="Calculate your basal metabolic rate: the calories your body burns at complete rest. Compare the Mifflin-St Jeor, Harris-Benedict and Katch-McArdle equations, and see your total daily calories at each activity level."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <div className="flex flex-wrap gap-6">
                        <Segmented name="bmr-units" legend="Units" value={unit} options={[{ value: "imperial", label: "US (lb, ft)" }, { value: "metric", label: "Metric (kg, cm)" }]} onChange={setUnit} />
                        <Segmented name="bmr-sex" legend="Sex" value={gender} options={[{ value: "female", label: "Female" }, { value: "male", label: "Male" }]} onChange={setGender} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Age"><NumberInput value={age} onChange={setAge} min={15} max={100} step={1} /></Field>
                        {unit === "imperial" ? (
                            <>
                                <Field label="Weight (lb)"><NumberInput value={weightLbs} onChange={setWeightLbs} min={1} /></Field>
                                <Field label="Height (ft, in)">
                                    <div className="flex gap-2">
                                        <NumberInput value={heightFt} onChange={setHeightFt} min={1} max={8} step={1} aria-label="Height feet" />
                                        <NumberInput value={heightIn} onChange={setHeightIn} min={0} max={11} aria-label="Height inches" />
                                    </div>
                                </Field>
                            </>
                        ) : (
                            <>
                                <Field label="Weight (kg)"><NumberInput value={weightKg} onChange={setWeightKg} min={1} /></Field>
                                <Field label="Height (cm)"><NumberInput value={heightCm} onChange={setHeightCm} min={50} max={250} /></Field>
                            </>
                        )}
                    </div>
                    <Field label="Body fat % (optional)" hint="Adds the Katch-McArdle formula, which uses lean body mass.">
                        <NumberInput value={bodyFat} onChange={setBodyFat} min={3} max={70} placeholder="e.g. 25" />
                    </Field>
                    {!valid && <p className="text-sm text-red-600">Check your age (15–100), weight and height.</p>}
                </Panel>

                <ResultPanel>
                    {r ? (
                        <>
                            <BigResult label="Your BMR (Mifflin-St Jeor)" value={kcal(r.mifflinStJeor)} note="Calories burned at complete rest. The most accurate formula for most adults." />
                            <StatList
                                items={[
                                    { label: "Revised Harris-Benedict", value: kcal(r.harrisBenedict) },
                                    { label: "Katch-McArdle", value: r.katchMcArdle === null ? "Enter body fat %" : kcal(r.katchMcArdle) },
                                ]}
                            />
                            <div>
                                <h3 className="mb-2 text-cq-label text-cq-text">Daily calories by activity level (TDEE)</h3>
                                <StatList items={(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((k) => ({ label: ACTIVITY_LABELS[k], value: kcal(r.tdee[k]) }))} />
                            </div>
                            <p className="text-xs text-cq-text-muted">
                                Estimates for healthy adults, not medical advice. Equations can differ from a measured metabolic rate by 10% or more.
                            </p>
                        </>
                    ) : (
                        <BigResult label="Your BMR" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
