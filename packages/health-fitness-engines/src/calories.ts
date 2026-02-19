export type ActivityLevel =
    | "sedentary"
    | "light"
    | "moderate"
    | "active"
    | "very_active";

export type Gender = "male" | "female";

export interface CalorieParams {
    weight: number; // kg if metric, lbs if imperial
    height: number; // cm if metric, inches if imperial
    age: number; // years
    gender: Gender;
    activityLevel: ActivityLevel;
    unit: "metric" | "imperial";
}

export interface CalorieResult {
    bmr: number;
    tdee: number;
    goals: {
        maintain: number;
        mildWeightLoss: number; // -0.25kg / 0.5lb per week
        weightLoss: number; // -0.5kg / 1lb per week
        extremeWeightLoss: number; // -1kg / 2lb per week
        mildWeightGain: number; // +0.25kg / 0.5lb per week
        weightGain: number; // +0.5kg / 1lb per week
        fastWeightGain: number; // +1kg / 2lb per week
    };
}

export function calculateCalories({
    weight,
    height,
    age,
    gender,
    activityLevel,
    unit,
}: CalorieParams): CalorieResult {
    let weightKg = weight;
    let heightCm = height;

    if (unit === "imperial") {
        weightKg = weight * 0.453592;
        heightCm = height * 2.54;
    }

    // Mifflin-St Jeor Equation
    let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;

    if (gender === "male") {
        bmr += 5;
    } else {
        bmr -= 161;
    }

    // Activity Multiplier
    const multipliers: Record<ActivityLevel, number> = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9,
    };

    const tdee = bmr * multipliers[activityLevel];

    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        goals: {
            maintain: Math.round(tdee),
            mildWeightLoss: Math.round(tdee - 250),
            weightLoss: Math.round(tdee - 500),
            extremeWeightLoss: Math.round(tdee - 1000),
            mildWeightGain: Math.round(tdee + 250),
            weightGain: Math.round(tdee + 500),
            fastWeightGain: Math.round(tdee + 1000),
        },
    };
}
