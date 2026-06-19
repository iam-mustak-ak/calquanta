export interface BodyFatParams {
    gender: "male" | "female";
    height: number;
    weight: number;
    neck: number;
    waist: number;
    hip?: number; // required for female
    unit: "metric" | "imperial";
}

export interface BodyFatResult {
    bodyFatPercentage: number;
    fatMass: number;
    leanMass: number;
    category: string;
}

export function calculateBodyFat(params: BodyFatParams): BodyFatResult {
    const { gender, height, weight, neck, waist, hip, unit } = params;

    // Convert everything to Metric (cm and kg) for calculation
    let h = height;
    let w = weight;
    let n = neck;
    let wa = waist;
    let hi = hip || 0;

    if (unit === "imperial") {
        h = height * 2.54;
        w = weight * 0.453592;
        n = neck * 2.54;
        wa = waist * 2.54;
        hi = (hip || 0) * 2.54;
    }

    let bodyFatPercentage: number;

    if (gender === "male") {
        // U.S. Navy Method for Men
        // BF% = 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
        if (wa - n <= 0 || h <= 0) {
            bodyFatPercentage = 0;
        } else {
            const denom =
                1.0324 - 0.19077 * Math.log10(wa - n) + 0.15456 * Math.log10(h);
            bodyFatPercentage = 495 / denom - 450;
        }
    } else {
        // U.S. Navy Method for Women
        // BF% = 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
        if (wa + hi - n <= 0 || h <= 0) {
            bodyFatPercentage = 0;
        } else {
            const denom =
                1.29579 - 0.35004 * Math.log10(wa + hi - n) + 0.221 * Math.log10(h);
            bodyFatPercentage = 495 / denom - 450;
        }
    }

    // Sanity checks
    if (!isFinite(bodyFatPercentage) || isNaN(bodyFatPercentage)) {
        bodyFatPercentage = 0;
    }
    bodyFatPercentage = Math.max(2, Math.min(bodyFatPercentage, 60));

    const fatMass = (w * bodyFatPercentage) / 100;
    const leanMass = w - fatMass;

    let category = "";
    if (gender === "male") {
        if (bodyFatPercentage < 6) category = "Essential fat";
        else if (bodyFatPercentage < 14) category = "Athletes";
        else if (bodyFatPercentage < 18) category = "Fitness";
        else if (bodyFatPercentage < 25) category = "Average";
        else category = "Obese";
    } else {
        if (bodyFatPercentage < 14) category = "Essential fat";
        else if (bodyFatPercentage < 21) category = "Athletes";
        else if (bodyFatPercentage < 25) category = "Fitness";
        else if (bodyFatPercentage < 32) category = "Average";
        else category = "Obese";
    }

    return {
        bodyFatPercentage: parseFloat(bodyFatPercentage.toFixed(1)),
        fatMass: parseFloat(fatMass.toFixed(2)),
        leanMass: parseFloat(leanMass.toFixed(2)),
        category,
    };
}
