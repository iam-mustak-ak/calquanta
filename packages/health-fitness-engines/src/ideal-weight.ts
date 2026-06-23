export interface IdealWeightParams {
    gender: "male" | "female";
    height: number; // cm in metric, inches in imperial
    unit: "metric" | "imperial";
    frameSize?: "small" | "medium" | "large";
    wristSize?: number; // cm or inches
}

export interface IdealWeightFormulaResult {
    value: number; // in kg
    valueLbs: number; // in lbs
}

export interface IdealWeightResult {
    devine: IdealWeightFormulaResult;
    robinson: IdealWeightFormulaResult;
    miller: IdealWeightFormulaResult;
    hamwi: IdealWeightFormulaResult;
    average: IdealWeightFormulaResult;
    healthyBmiRange: {
        min: IdealWeightFormulaResult;
        max: IdealWeightFormulaResult;
    };
    frameSizeUsed: "small" | "medium" | "large";
    isHeightUnderLimit: boolean;
}

export function calculateIdealWeight(params: IdealWeightParams): IdealWeightResult {
    const { gender, height, unit, frameSize, wristSize } = params;

    let heightInches = height;
    let heightCm = height;

    if (unit === "metric") {
        heightInches = height / 2.54;
    } else {
        heightCm = height * 2.54;
    }

    // Determine frame size
    let frame: "small" | "medium" | "large" = frameSize || "medium";

    if (wristSize && wristSize > 0) {
        let wristCm = wristSize;
        if (unit === "imperial") {
            wristCm = wristSize * 2.54;
        }

        const ratio = heightCm / wristCm;

        if (gender === "male") {
            if (ratio > 10.4) frame = "small";
            else if (ratio >= 9.6) frame = "medium";
            else frame = "large";
        } else {
            if (ratio > 11.0) frame = "small";
            else if (ratio >= 10.1) frame = "medium";
            else frame = "large";
        }
    }

    const isHeightUnderLimit = heightInches < 60;
    const inchesDiff = heightInches - 60;

    let devineKg = 0;
    let robinsonKg = 0;
    let millerKg = 0;
    let hamwiKg = 0;

    if (gender === "male") {
        devineKg = 50.0 + 2.3 * inchesDiff;
        robinsonKg = 52.0 + 1.9 * inchesDiff;
        millerKg = 56.2 + 1.41 * inchesDiff;
        hamwiKg = 48.0 + 2.7 * inchesDiff;
    } else {
        devineKg = 45.5 + 2.3 * inchesDiff;
        robinsonKg = 49.0 + 1.7 * inchesDiff;
        millerKg = 53.1 + 1.36 * inchesDiff;
        hamwiKg = 45.5 + 2.2 * inchesDiff;
    }

    // Apply frame size factor
    const frameFactor = frame === "small" ? 0.9 : frame === "large" ? 1.1 : 1.0;

    devineKg *= frameFactor;
    robinsonKg *= frameFactor;
    millerKg *= frameFactor;
    hamwiKg *= frameFactor;

    // Cap at a reasonable minimum weight of 25kg
    devineKg = Math.max(25, devineKg);
    robinsonKg = Math.max(25, robinsonKg);
    millerKg = Math.max(25, millerKg);
    hamwiKg = Math.max(25, hamwiKg);

    const averageKg = (devineKg + robinsonKg + millerKg + hamwiKg) / 4;

    // Healthy BMI range calculations
    const heightM = heightCm / 100;
    const minBmiKg = 18.5 * (heightM * heightM);
    const maxBmiKg = 24.9 * (heightM * heightM);

    const toFormulaResult = (kg: number): IdealWeightFormulaResult => {
        return {
            value: parseFloat(kg.toFixed(1)),
            valueLbs: parseFloat((kg * 2.20462).toFixed(1)),
        };
    };

    return {
        devine: toFormulaResult(devineKg),
        robinson: toFormulaResult(robinsonKg),
        miller: toFormulaResult(millerKg),
        hamwi: toFormulaResult(hamwiKg),
        average: toFormulaResult(averageKg),
        healthyBmiRange: {
            min: toFormulaResult(minBmiKg),
            max: toFormulaResult(maxBmiKg),
        },
        frameSizeUsed: frame,
        isHeightUnderLimit,
    };
}
