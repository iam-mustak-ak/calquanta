"use client";

import { useState } from "react";
import {
    calculateMacros,
    MACRO_PRESETS,
    type ActivityLevel,
    type Gender,
    type MacroDiet,
    type MacroGoal,
    type MacroSplit,
} from "@workspace/health-fitness-engines";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num } from "@/components/tools/ToolUi";

const ACTIVITIES: { value: ActivityLevel; label: string }[] = [
    { value: "sedentary", label: "Sedentary: little or no exercise" },
    { value: "light", label: "Light: exercise 1–3 days a week" },
    { value: "moderate", label: "Moderate: exercise 3–5 days a week" },
    { value: "active", label: "Active: hard exercise 6–7 days a week" },
    { value: "very_active", label: "Very active: physical job or training twice a day" },
];

const GOALS: { value: MacroGoal; label: string }[] = [
    { value: "lose", label: "Lose 1 lb (0.5 kg) a week" },
    { value: "mild_lose", label: "Lose 0.5 lb (0.25 kg) a week" },
    { value: "maintain", label: "Maintain weight" },
    { value: "mild_gain", label: "Lean bulk: gain 0.5 lb (0.25 kg) a week" },
    { value: "gain", label: "Gain 1 lb (0.5 kg) a week" },
];

const DIETS: { value: MacroDiet; label: string }[] = [
    { value: "balanced", label: "Balanced" },
    { value: "high_protein", label: "High protein" },
    { value: "low_carb", label: "Low carb" },
    { value: "keto", label: "Keto" },
    { value: "custom", label: "Custom" },
];

const MACRO_COLORS = { protein: "#2563eb", carbs: "#f59e0b", fat: "#10b981" };

export function MacroCalculator() {
    const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
    const [gender, setGender] = useState<Gender>("male");
    const [age, setAge] = useState("30");
    const [weightLbs, setWeightLbs] = useState("175");
    const [heightFt, setHeightFt] = useState("5");
    const [heightIn, setHeightIn] = useState("10");
    const [weightKg, setWeightKg] = useState("79");
    const [heightCm, setHeightCm] = useState("178");
    const [activity, setActivity] = useState<ActivityLevel>("moderate");
    const [goal, setGoal] = useState<MacroGoal>("lose");
    const [diet, setDiet] = useState<MacroDiet>("balanced");
    const [custom, setCustom] = useState<Record<keyof MacroSplit, string>>({ protein: "30", carbs: "40", fat: "30" });
    const [calorieOverride, setCalorieOverride] = useState("");
    const [meals, setMeals] = useState("3");

    const split: MacroSplit =
        diet === "custom"
            ? { protein: num(custom.protein) ?? 0, carbs: num(custom.carbs) ?? 0, fat: num(custom.fat) ?? 0 }
            : MACRO_PRESETS[diet];

    const weight = unit === "imperial" ? num(weightLbs) : num(weightKg);
    const height = unit === "imperial" ? (num(heightFt) ?? 0) * 12 + (num(heightIn) ?? 0) : num(heightCm);
    const years = num(age);
    const splitTotal = split.protein + split.carbs + split.fat;
    const valid =
        weight !== null && weight > 0 && height !== null && height > 0 && years !== null && years >= 15 && years <= 100 && Math.abs(splitTotal - 100) < 0.01;

    const result = !valid
        ? null
        : calculateMacros({
            weight: weight!,
            height: height!,
            age: years!,
            gender,
            activityLevel: activity,
            unit,
            goal,
            split,
            calorieOverride: num(calorieOverride) ?? undefined,
        });

    const mealCount = Math.min(Math.max(Math.round(num(meals) ?? 3), 1), 8);
    const g = (n: number) => `${n.toLocaleString("en-US")} g`;

    return (
        <ToolFrame
            title="Macro Calculator"
            intro="Find your daily protein, carbs and fat in grams for weight loss, maintenance or muscle gain. Your calorie target comes from the Mifflin-St Jeor equation and your activity level."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <div className="flex flex-wrap gap-6">
                        <Segmented name="units" legend="Units" value={unit} options={[{ value: "imperial", label: "US (lb, ft)" }, { value: "metric", label: "Metric (kg, cm)" }]} onChange={setUnit} />
                        <Segmented name="sex" legend="Sex" value={gender} options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }]} onChange={setGender} />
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
                    <Field label="Activity level">
                        <select className={INPUT_CLASS} value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}>
                            {ACTIVITIES.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                        </select>
                    </Field>
                    <Field label="Goal">
                        <select className={INPUT_CLASS} value={goal} onChange={(e) => setGoal(e.target.value as MacroGoal)}>
                            {GOALS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </Field>
                    <Segmented name="diet" legend="Macro split" value={diet} options={DIETS} onChange={(d) => {
                        if (d === "custom" && diet !== "custom") {
                            const from = MACRO_PRESETS[diet];
                            setCustom({ protein: String(from.protein), carbs: String(from.carbs), fat: String(from.fat) });
                        }
                        setDiet(d);
                    }} />
                    {diet === "custom" ? (
                        <div className="grid gap-4 sm:grid-cols-3">
                            {(["protein", "carbs", "fat"] as const).map((k) => (
                                <Field key={k} label={`${k[0]!.toUpperCase()}${k.slice(1)} %`}>
                                    <NumberInput value={custom[k]} onChange={(v) => setCustom((c) => ({ ...c, [k]: v }))} min={0} max={100} />
                                </Field>
                            ))}
                        </div>
                    ) : (
                        <p className="text-cq-small text-cq-text-muted">
                            {split.protein}% protein · {split.carbs}% carbs · {split.fat}% fat
                        </p>
                    )}
                    {Math.abs(splitTotal - 100) >= 0.01 && <p className="text-sm text-red-600">Percentages add up to {splitTotal}%. Make them total 100%.</p>}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Daily calories (optional)" hint="Leave blank to use the estimate.">
                            <NumberInput value={calorieOverride} onChange={setCalorieOverride} min={800} max={10000} placeholder="Auto" />
                        </Field>
                        <Field label="Meals per day"><NumberInput value={meals} onChange={setMeals} min={1} max={8} step={1} /></Field>
                    </div>
                    {!valid && Math.abs(splitTotal - 100) < 0.01 && <p className="text-sm text-red-600">Check your age (15–100), weight and height.</p>}
                </Panel>

                <ResultPanel>
                    {result ? (
                        <>
                            <BigResult
                                label="Daily calorie target"
                                value={`${result.calories.toLocaleString("en-US")} kcal`}
                                note={`Maintenance (TDEE) ${result.tdee.toLocaleString("en-US")} kcal · BMR ${result.bmr.toLocaleString("en-US")} kcal`}
                            />
                            <div className="grid grid-cols-3 gap-3">
                                {([
                                    ["Protein", result.protein, result.proteinCalories, MACRO_COLORS.protein],
                                    ["Carbs", result.carbs, result.carbsCalories, MACRO_COLORS.carbs],
                                    ["Fat", result.fat, result.fatCalories, MACRO_COLORS.fat],
                                ] as const).map(([label, grams, kcal, color]) => (
                                    <div key={label} className="rounded-cq-md border border-cq-blue/20 bg-cq-bg p-3">
                                        <p className="flex items-center gap-1.5 text-cq-caption font-semibold text-cq-text-muted">
                                            <span className="inline-block size-2.5 rounded-full" style={{ backgroundColor: color }} aria-hidden />
                                            {label}
                                        </p>
                                        <p className="mt-1 text-cq-h3 font-bold tabular-nums text-cq-navy">{g(grams)}</p>
                                        <p className="text-cq-caption tabular-nums text-cq-text-muted">{kcal.toLocaleString("en-US")} kcal</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label={`Calories: ${split.protein}% protein, ${split.carbs}% carbs, ${split.fat}% fat`}>
                                <div style={{ width: `${split.protein}%`, backgroundColor: MACRO_COLORS.protein }} />
                                <div style={{ width: `${split.carbs}%`, backgroundColor: MACRO_COLORS.carbs }} />
                                <div style={{ width: `${split.fat}%`, backgroundColor: MACRO_COLORS.fat }} />
                            </div>
                            <StatList
                                items={[
                                    { label: `Per meal (${mealCount} meals)`, value: `${Math.round(result.protein / mealCount)} g P · ${Math.round(result.carbs / mealCount)} g C · ${Math.round(result.fat / mealCount)} g F` },
                                    { label: "Protein per body weight", value: `${result.proteinPerKg} g/kg (${result.proteinPerLb} g/lb)` },
                                    { label: "Calorie change vs maintenance", value: `${result.calories - result.tdee > 0 ? "+" : ""}${(result.calories - result.tdee).toLocaleString("en-US")} kcal/day` },
                                ]}
                            />
                            {result.proteinPerKg > 0 && result.proteinPerKg < 1.2 && goal !== "maintain" && (
                                <p className="text-cq-small text-cq-text-muted">
                                    Protein is below 1.2 g/kg. Many sports nutrition guidelines suggest 1.4–2.0 g/kg when losing fat or building muscle. Try the high-protein split.
                                </p>
                            )}
                            <p className="text-xs text-cq-text-muted">
                                Estimates for healthy adults, not medical advice. Weight-loss targets never go below 1,200 kcal (women) or 1,500 kcal (men). Talk to a doctor or registered dietitian before major diet changes, especially if pregnant or managing a health condition.
                            </p>
                        </>
                    ) : (
                        <BigResult label="Daily calorie target" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
