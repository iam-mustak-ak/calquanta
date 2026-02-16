export interface EmergencyFundInput {
    rentOrMortgage: number;
    utilities: number;
    food: number;
    transportation: number;
    insurance: number;
    debtPayments: number;
    otherExpenses: number;
    targetMonths: number;
    currentSavings: number;
}

export interface EmergencyFundResult {
    totalMonthlyExpenses: number;
    targetFundAmount: number;
    shortfall: number;
    monthsCovered: number;
    percentageSaved: number;
    isGoalMet: boolean;
}

export function calculateEmergencyFund(
    input: EmergencyFundInput,
): EmergencyFundResult {
    const {
        rentOrMortgage,
        utilities,
        food,
        transportation,
        insurance,
        debtPayments,
        otherExpenses,
        targetMonths,
        currentSavings,
    } = input;

    const totalMonthlyExpenses =
        rentOrMortgage +
        utilities +
        food +
        transportation +
        insurance +
        debtPayments +
        otherExpenses;

    const targetFundAmount = totalMonthlyExpenses * targetMonths;
    const shortfall = Math.max(0, targetFundAmount - currentSavings);

    // Avoid division by zero
    const monthsCovered =
        totalMonthlyExpenses > 0 ? currentSavings / totalMonthlyExpenses : 0;

    const percentageSaved =
        targetFundAmount > 0
            ? Math.min(100, (currentSavings / targetFundAmount) * 100)
            : 0;

    return {
        totalMonthlyExpenses,
        targetFundAmount,
        shortfall,
        monthsCovered,
        percentageSaved,
        isGoalMet: currentSavings >= targetFundAmount,
    };
}
