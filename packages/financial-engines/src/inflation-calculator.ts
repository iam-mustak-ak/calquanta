export interface InflationParams {
    amount: number;
    averageRate: number; // annual percentage
    years: number;
}

export interface InflationResult {
    futureValue: number;
    purchasingPower: number; // what that future value is worth in today's dollars (if deflation/inflation)
    totalInflation: number; // percentage
}

export function calculateInflation({
    amount,
    averageRate,
    years,
}: InflationParams): InflationResult {
    const rateDecimal = averageRate / 100;

    // Future Value = Amount * (1 + r)^n
    const futureValue = amount * Math.pow(1 + rateDecimal, years);

    // Purchasing Power: How much $X today will buy in N years
    // This is Amount / (1 + r)^n
    const purchasingPower = amount / Math.pow(1 + rateDecimal, years);

    // Total Inflation = ((1 + r)^n - 1) * 100
    const totalInflation = (Math.pow(1 + rateDecimal, years) - 1) * 100;

    return {
        futureValue: parseFloat(futureValue.toFixed(2)),
        purchasingPower: parseFloat(purchasingPower.toFixed(2)),
        totalInflation: parseFloat(totalInflation.toFixed(2)),
    };
}

/**
 * Historical US Inflation Data (CPI-U Annual Averages)
 * Source: Bureau of Labor Statistics
 * Simplified for common years.
 */
export const US_CPI_DATA: Record<number, number> = {
    1913: 9.9,
    1920: 20.0,
    1930: 16.7,
    1940: 14.0,
    1950: 24.1,
    1960: 29.6,
    1970: 38.8,
    1980: 82.4,
    1990: 130.7,
    2000: 172.2,
    2010: 218.056,
    2020: 258.811,
    2021: 270.97,
    2022: 292.655,
    2023: 304.702,
    2024: 313.689,
    2025: 321.943,
};

export function calculateHistoricalInflation(
    amount: number,
    startYear: number,
    endYear: number,
): number {
    const startCPI = US_CPI_DATA[startYear];
    const endCPI = US_CPI_DATA[endYear];

    if (!startCPI || !endCPI) return -1;

    return (amount * endCPI) / startCPI;
}
