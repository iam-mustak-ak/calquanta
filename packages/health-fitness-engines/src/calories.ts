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
    if (weight <= 0 || height <= 0 || age <= 0) {
        return {
            bmr: 0,
            tdee: 0,
            goals: {
                maintain: 0,
                mildWeightLoss: 0,
                weightLoss: 0,
                extremeWeightLoss: 0,
                mildWeightGain: 0,
                weightGain: 0,
                fastWeightGain: 0,
            },
        };
    }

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
    const maintain = Math.round(tdee);
    const minSafeCalories = gender === "male" ? 1500 : 1200;

    return {
        bmr: Math.round(bmr),
        tdee: maintain,
        goals: {
            maintain,
            mildWeightLoss: Math.max(minSafeCalories, Math.round(tdee - 250)),
            weightLoss: Math.max(minSafeCalories, Math.round(tdee - 500)),
            extremeWeightLoss: Math.max(minSafeCalories, Math.round(tdee - 1000)),
            mildWeightGain: Math.round(tdee + 250),
            weightGain: Math.round(tdee + 500),
            fastWeightGain: Math.round(tdee + 1000),
        },
    };
}
