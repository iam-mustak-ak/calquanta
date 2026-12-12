import { calculateCalories, type CalorieParams } from "./calories";

// Macronutrient split from a daily calorie target.
// Energy per gram (Atwater factors): protein 4 kcal, carbohydrate 4 kcal, fat 9 kcal.
// Calorie targets come from calculateCalories (Mifflin-St Jeor BMR × activity factor).

export const KCAL_PER_GRAM = { protein: 4, carbs: 4, fat: 9 } as const;

export type MacroGoal =
    | "lose"
    | "mild_lose"
    | "maintain"
    | "mild_gain"
    | "gain";

export type MacroDiet = "balanced" | "high_protein" | "low_carb" | "keto" | "custom";

export interface MacroSplit {
    /** Percent of calories from protein, carbs and fat; should sum to 100. */
    protein: number;
    carbs: number;
    fat: number;
}

export const MACRO_PRESETS: Record<Exclude<MacroDiet, "custom">, MacroSplit> = {
    balanced: { protein: 30, carbs: 40, fat: 30 },
    high_protein: { protein: 40, carbs: 30, fat: 30 },
    low_carb: { protein: 35, carbs: 25, fat: 40 },
    keto: { protein: 25, carbs: 5, fat: 70 },
};

export interface MacroGrams {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    proteinCalories: number;
    carbsCalories: number;
    fatCalories: number;
}

/** Grams of each macronutrient for a calorie target and a percentage split. */
export function macrosFromCalories(calories: number, split: MacroSplit): MacroGrams {
    const kcal = Math.max(0, calories);
    const proteinCalories = (kcal * split.protein) / 100;
    const carbsCalories = (kcal * split.carbs) / 100;
    const fatCalories = (kcal * split.fat) / 100;
    return {
        calories: Math.round(kcal),
        protein: Math.round(proteinCalories / KCAL_PER_GRAM.protein),
        carbs: Math.round(carbsCalories / KCAL_PER_GRAM.carbs),
        fat: Math.round(fatCalories / KCAL_PER_GRAM.fat),
        proteinCalories: Math.round(proteinCalories),
        carbsCalories: Math.round(carbsCalories),
        fatCalories: Math.round(fatCalories),
    };
}

export interface MacroParams extends CalorieParams {
    goal: MacroGoal;
    split: MacroSplit;
    /** Optional: use this daily calorie target instead of the estimate. */
    calorieOverride?: number;
}

export interface MacroResult extends MacroGrams {
    bmr: number;
    tdee: number;
    /** Protein grams per kg and per lb of body weight, for comparison with guidelines. */
    proteinPerKg: number;
    proteinPerLb: number;
    splitTotal: number;
}

const GOAL_KEY: Record<MacroGoal, keyof ReturnType<typeof calculateCalories>["goals"]> = {
    lose: "weightLoss",
    mild_lose: "mildWeightLoss",
    maintain: "maintain",
    mild_gain: "mildWeightGain",
    gain: "weightGain",
};

export function calculateMacros(params: MacroParams): MacroResult {
    const energy = calculateCalories(params);
    const target =
        params.calorieOverride && params.calorieOverride > 0
            ? params.calorieOverride
            : energy.goals[GOAL_KEY[params.goal]];
    const grams = macrosFromCalories(target, params.split);
    const weightKg = params.unit === "imperial" ? params.weight * 0.453592 : params.weight;
    return {
        ...grams,
        bmr: energy.bmr,
        tdee: energy.tdee,
        proteinPerKg: weightKg > 0 ? Math.round((grams.protein / weightKg) * 10) / 10 : 0,
        proteinPerLb: weightKg > 0 ? Math.round((grams.protein / (weightKg / 0.453592)) * 100) / 100 : 0,
        splitTotal: params.split.protein + params.split.carbs + params.split.fat,
    };
}
