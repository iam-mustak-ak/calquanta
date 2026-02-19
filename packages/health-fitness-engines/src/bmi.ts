export interface BMIParams {
    weight: number; // kg or lbs
    height: number; // cm or inches
    unit: "metric" | "imperial";
}

export interface BMIResult {
    bmi: number;
    category: string;
    healthyWeightRange: [number, number];
}

export function calculateBMI({ weight, height, unit }: BMIParams): BMIResult {
    let bmiValue: number;
    let minWeight: number;
    let maxWeight: number;

    if (height <= 0 || weight <= 0) {
        return {
            bmi: 0,
            category: "Invalid Input",
            healthyWeightRange: [0, 0],
        };
    }

    if (unit === "imperial") {
        // Imperial: weight in lbs, height in inches
        // BMI = (weight / (height * height)) * 703
        bmiValue = (weight / (height * height)) * 703;

        // Healthy range (BMI 18.5 - 24.9)
        // Weight = (BMI * height * height) / 703
        minWeight = (18.5 * height * height) / 703;
        maxWeight = (24.9 * height * height) / 703;
    } else {
        // Metric: weight in kg, height in cm
        // Convert height to meters
        const heightM = height / 100;
        bmiValue = weight / (heightM * heightM);

        // Healthy range
        minWeight = 18.5 * heightM * heightM;
        maxWeight = 24.9 * heightM * heightM;
    }

    let category = "";
    if (bmiValue < 18.5) category = "Underweight";
    else if (bmiValue < 25) category = "Normal weight";
    else if (bmiValue < 30) category = "Overweight";
    else category = "Obese";

    return {
        bmi: parseFloat(bmiValue.toFixed(1)),
        category,
        healthyWeightRange: [
            parseFloat(minWeight.toFixed(1)),
            parseFloat(maxWeight.toFixed(1)),
        ],
    };
}
