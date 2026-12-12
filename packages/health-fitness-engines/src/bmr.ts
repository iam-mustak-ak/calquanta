import type { ActivityLevel, Gender } from "./calories";

// Basal metabolic rate by three published equations.
// - Mifflin-St Jeor (1990): 10W + 6.25H − 5A + 5 (men) / − 161 (women)
// - Revised Harris-Benedict (Roza & Shizgal, 1984):
//     men   88.362 + 13.397W + 4.799H − 5.677A
//     women 447.593 + 9.247W + 3.098H − 4.330A
// - Katch-McArdle: 370 + 21.6 × lean body mass (kg), when body-fat % is known.
// W = weight (kg), H = height (cm), A = age (years).

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
};

export interface BmrParams {
    weight: number; // kg if metric, lb if imperial
    height: number; // cm if metric, inches if imperial
    age: number;
    gender: Gender;
    unit: "metric" | "imperial";
    /** Optional body-fat percentage, enables Katch-McArdle. */
    bodyFatPercent?: number;
}

export interface BmrResult {
    mifflinStJeor: number;
    harrisBenedict: number;
    katchMcArdle: number | null;
    /** Daily calories at each activity level, using Mifflin-St Jeor. */
    tdee: Record<ActivityLevel, number>;
}

export function calculateBmr(params: BmrParams): BmrResult | null {
    const w = params.unit === "imperial" ? params.weight * 0.453592 : params.weight;
    const h = params.unit === "imperial" ? params.height * 2.54 : params.height;
    const a = params.age;
    if (!(w > 0 && h > 0 && a > 0)) return null;

    const male = params.gender === "male";
    const mifflin = 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161);
    const harris = male
        ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * a
        : 447.593 + 9.247 * w + 3.098 * h - 4.33 * a;
    const bf = params.bodyFatPercent;
    const katch = bf !== undefined && bf > 0 && bf < 100 ? 370 + 21.6 * w * (1 - bf / 100) : null;

    const tdee = Object.fromEntries(
        Object.entries(ACTIVITY_MULTIPLIERS).map(([k, m]) => [k, Math.round(mifflin * m)]),
    ) as Record<ActivityLevel, number>;

    return {
        mifflinStJeor: Math.round(mifflin),
        harrisBenedict: Math.round(harris),
        katchMcArdle: katch === null ? null : Math.round(katch),
        tdee,
    };
}
