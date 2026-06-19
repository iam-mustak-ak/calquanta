import Decimal from "decimal.js";

// Configure Decimal for financial precision
Decimal.set({ precision: 20, rounding: Decimal.ROUND_HALF_UP });

export interface MortgageInput {
    loanAmount: number;
    interestRate: number; // Percentage, e.g., 6.5 for 6.5%
    loanTermYears: number;
    propertyTax?: number; // Annual
    homeInsurance?: number; // Annual
    pmi?: number; // Monthly Private Mortgage Insurance
    hoaFees?: number; // Monthly
    otherCosts?: number; // Monthly
    startDate: Date; // Required start date for amortization schedule purity
    propertyTaxIncreaseRate?: number; // Annual percentage increase
    homeInsuranceIncreaseRate?: number; // Annual percentage increase
    hoaFeeIncreaseRate?: number; // Annual percentage increase
    otherCostsIncreaseRate?: number; // Annual percentage increase
}

export interface AmortizationPayment {
    paymentNumber: number;
    paymentDate: Date;
    principalPayload: number;
    interestPayload: number;
    remainingBalance: number;
    totalPayment: number;
}

export interface MortgageResult {
    monthlyPrincipalAndInterest: number;
    monthlyPropertyTax: number;
    monthlyHomeInsurance: number;
    monthlyPMI: number;
    monthlyHOA: number;
    monthlyOtherCosts: number;
    totalMonthlyPayment: number; // For first month
    totalLifetimePropertyTax: number;
    totalLifetimeHomeInsurance: number;
    totalLifetimeHOA: number;
    totalLifetimePMI: number;
    totalLifetimeOtherCosts: number;
    totalInterest: number;
    totalPayment: number;
    amortizationSchedule: AmortizationPayment[];
}

/**
 * Calculates mortgage payments using the standard amortization formula.
 * Formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n - 1 ]
 * Where:
 * M = Total monthly payment
 * P = Principal loan amount
 * i = Monthly interest rate
 * n = Number of payments
 *
 * All calculations use decimal.js for high precision arithmetic to avoid
 * floating point errors common in financial calculations.
 */
export function calculateMortgage(input: MortgageInput): MortgageResult {
    const {
        loanAmount,
        interestRate,
        loanTermYears,
        propertyTax = 0,
        homeInsurance = 0,
        pmi = 0,
        hoaFees = 0,
        otherCosts = 0,
        startDate,
        propertyTaxIncreaseRate = 0,
        homeInsuranceIncreaseRate = 0,
        hoaFeeIncreaseRate = 0,
        otherCostsIncreaseRate = 0,
    } = input;

    if (loanAmount <= 0 || loanTermYears <= 0) {
        return {
            monthlyPrincipalAndInterest: 0,
            monthlyPropertyTax: 0,
            monthlyHomeInsurance: 0,
            monthlyPMI: 0,
            monthlyHOA: 0,
            monthlyOtherCosts: 0,
            totalMonthlyPayment: 0,
            totalLifetimePropertyTax: 0,
            totalLifetimeHomeInsurance: 0,
            totalLifetimeHOA: 0,
            totalLifetimePMI: 0,
            totalLifetimeOtherCosts: 0,
            totalInterest: 0,
            totalPayment: 0,
            amortizationSchedule: [],
        };
    }

    // Convert inputs to Decimal
    const P = new Decimal(loanAmount);
    const annualRate = new Decimal(interestRate).div(100);
    const monthlyRate = annualRate.div(12);
    const n = new Decimal(loanTermYears).times(12);

    // Calculate Monthly Principal and Interest (PI)
    let monthlyPI: Decimal;

    if (monthlyRate.eq(0)) {
        monthlyPI = P.div(n);
    } else {
        // numerator = i * (1 + i)^n
        const onePlusRatePowN = monthlyRate.plus(1).pow(n);
        const numerator = monthlyRate.times(onePlusRatePowN);

        // denominator = (1 + i)^n - 1
        const denominator = onePlusRatePowN.minus(1);

        // M = P * (numerator / denominator)
        monthlyPI = P.times(numerator.div(denominator));
    }

    // Initial Monthly Extras (Base Year 1)
    const initialMonthlyTax = new Decimal(propertyTax).div(12);
    const initialMonthlyInsurance = new Decimal(homeInsurance).div(12);
    const initialMonthlyPMI = new Decimal(pmi);
    const initialMonthlyHOA = new Decimal(hoaFees);
    const initialMonthlyOther = new Decimal(otherCosts);

    // Total Initial Monthly Payment
    const totalMonthlyInitial = monthlyPI
        .plus(initialMonthlyTax)
        .plus(initialMonthlyInsurance)
        .plus(initialMonthlyPMI)
        .plus(initialMonthlyHOA)
        .plus(initialMonthlyOther);

    // Generate Amortization Schedule
    const schedule: AmortizationPayment[] = [];
    let remainingBalance = P;
    let totalInterest = new Decimal(0);

    // Track lifetime totals
    let totalLifetimeTax = new Decimal(0);
    let totalLifetimeInsurance = new Decimal(0);
    let totalLifetimeHOA = new Decimal(0);
    let totalLifetimePMI = new Decimal(0);
    let totalLifetimeOther = new Decimal(0);
    let totalLifetimePayment = new Decimal(0);

    const numPayments = n.toNumber();

    // Multipliers for annual increases (starts at 1.0)
    let taxMultiplier = new Decimal(1);
    let insuranceMultiplier = new Decimal(1);
    let hoaMultiplier = new Decimal(1);
    let otherMultiplier = new Decimal(1);

    // Rate increases per year (1 + rate/100)
    const taxIncreaseFactor = new Decimal(1).plus(
        new Decimal(propertyTaxIncreaseRate).div(100),
    );
    const insuranceIncreaseFactor = new Decimal(1).plus(
        new Decimal(homeInsuranceIncreaseRate).div(100),
    );
    const hoaIncreaseFactor = new Decimal(1).plus(
        new Decimal(hoaFeeIncreaseRate).div(100),
    );
    const otherIncreaseFactor = new Decimal(1).plus(
        new Decimal(otherCostsIncreaseRate).div(100),
    );

    for (let i = 1; i <= numPayments; i++) {
        // Calculations for CURRENT month

        // Check if we entered a new year (every 12 months) to apply increases
        // Increase applies starting month 13, 25, etc.
        if (i > 1 && (i - 1) % 12 === 0) {
            taxMultiplier = taxMultiplier.times(taxIncreaseFactor);
            insuranceMultiplier = insuranceMultiplier.times(
                insuranceIncreaseFactor,
            );
            hoaMultiplier = hoaMultiplier.times(hoaIncreaseFactor);
            otherMultiplier = otherMultiplier.times(otherIncreaseFactor);
        }

        const currentMonthlyTax = initialMonthlyTax.times(taxMultiplier);
        const currentMonthlyInsurance =
            initialMonthlyInsurance.times(insuranceMultiplier);
        const currentMonthlyHOA = initialMonthlyHOA.times(hoaMultiplier);
        // PMI assumes constant or manual removal logic (not implemented here fully dynamic removal based on LTV yet to keep simple)
        // But let's assume PMI is constant for now as per previous logic, unless user sets 0.
        const currentMonthlyPMI = initialMonthlyPMI;
        const currentMonthlyOther = initialMonthlyOther.times(otherMultiplier);

        // Interest for this month = Remaining Balance * Monthly Rate
        const interestPayment = remainingBalance.times(monthlyRate);

        // Principal for this month = Monthly PI - Interest
        let principalPayment = monthlyPI.minus(interestPayment);

        // Handle last payment rounding differences
        if (remainingBalance.minus(principalPayment).lt(0.01)) {
            principalPayment = remainingBalance;
        }

        // Update Remaining Balance
        remainingBalance = remainingBalance.minus(principalPayment);
        if (remainingBalance.lt(0)) {
            remainingBalance = new Decimal(0);
        }

        totalInterest = totalInterest.plus(interestPayment);

        // Accumulate specific lifetime totals
        totalLifetimeTax = totalLifetimeTax.plus(currentMonthlyTax);
        totalLifetimeInsurance = totalLifetimeInsurance.plus(
            currentMonthlyInsurance,
        );
        totalLifetimeHOA = totalLifetimeHOA.plus(currentMonthlyHOA);
        totalLifetimePMI = totalLifetimePMI.plus(currentMonthlyPMI);
        totalLifetimeOther = totalLifetimeOther.plus(currentMonthlyOther);

        const currentPI = principalPayment.plus(interestPayment);

        const currentTotalPayment = currentPI
            .plus(currentMonthlyTax)
            .plus(currentMonthlyInsurance)
            .plus(currentMonthlyPMI)
            .plus(currentMonthlyHOA)
            .plus(currentMonthlyOther);

        totalLifetimePayment = totalLifetimePayment.plus(currentTotalPayment);

        // Calculate Date
        const pDate = new Date(startDate);
        pDate.setMonth(startDate.getMonth() + i);

        schedule.push({
            paymentNumber: i,
            paymentDate: pDate,
            principalPayload: principalPayment.toDecimalPlaces(2).toNumber(),
            interestPayload: interestPayment.toDecimalPlaces(2).toNumber(),
            remainingBalance: remainingBalance.toDecimalPlaces(2).toNumber(),
            totalPayment: currentTotalPayment.toDecimalPlaces(2).toNumber(),
        });

        if (remainingBalance.isZero()) break;
    }

    return {
        monthlyPrincipalAndInterest: monthlyPI.toDecimalPlaces(2).toNumber(),
        monthlyPropertyTax: initialMonthlyTax.toDecimalPlaces(2).toNumber(),
        monthlyHomeInsurance: initialMonthlyInsurance
            .toDecimalPlaces(2)
            .toNumber(),
        monthlyPMI: initialMonthlyPMI.toDecimalPlaces(2).toNumber(),
        monthlyHOA: initialMonthlyHOA.toDecimalPlaces(2).toNumber(),
        monthlyOtherCosts: initialMonthlyOther.toDecimalPlaces(2).toNumber(),
        totalMonthlyPayment: totalMonthlyInitial.toDecimalPlaces(2).toNumber(),

        totalLifetimePropertyTax: totalLifetimeTax
            .toDecimalPlaces(2)
            .toNumber(),
        totalLifetimeHomeInsurance: totalLifetimeInsurance
            .toDecimalPlaces(2)
            .toNumber(),
        totalLifetimeHOA: totalLifetimeHOA.toDecimalPlaces(2).toNumber(),
        totalLifetimePMI: totalLifetimePMI.toDecimalPlaces(2).toNumber(),
        totalLifetimeOtherCosts: totalLifetimeOther
            .toDecimalPlaces(2)
            .toNumber(),

        totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
        totalPayment: totalLifetimePayment.toDecimalPlaces(2).toNumber(),
        amortizationSchedule: schedule,
    };
}
