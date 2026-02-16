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
    startDate: Date; // Required start date for amortization schedule purity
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
    totalMonthlyPayment: number;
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
        startDate,
    } = input;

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

    // Monthly Extras
    const monthlyTax = new Decimal(propertyTax).div(12);
    const monthlyInsurance = new Decimal(homeInsurance).div(12);
    const monthlyPMIDecimal = new Decimal(pmi);
    const monthlyHOADecimal = new Decimal(hoaFees);

    // Total Monthly Payment
    const totalMonthly = monthlyPI
        .plus(monthlyTax)
        .plus(monthlyInsurance)
        .plus(monthlyPMIDecimal)
        .plus(monthlyHOADecimal);

    // Generate Amortization Schedule
    const schedule: AmortizationPayment[] = [];
    let remainingBalance = P;
    let totalInterest = new Decimal(0);
    const numPayments = n.toNumber();

    // Clone date to avoid mutation if passed by reference (though input date is likely new)
    const currentDate = new Date(startDate);

    for (let i = 1; i <= numPayments; i++) {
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

        // Calculate Date
        // Note: Simple month increment. Complex date logic (e.g. days in month) usually ignored in simple schedules.
        // We'll increment month index.
        const paymentDate = new Date(currentDate);
        paymentDate.setMonth(currentDate.getMonth() + (i - 1)); // Logic logic needs check.
        // Actually, usually it's next month.
        // If start date is today, first payment is usually next month.
        // Let's assume startDate is the *loan start date*, so payment 1 is next month.
        const pDate = new Date(startDate);
        pDate.setMonth(startDate.getMonth() + i);

        schedule.push({
            paymentNumber: i,
            paymentDate: pDate,
            principalPayload: principalPayment.toDecimalPlaces(2).toNumber(),
            interestPayload: interestPayment.toDecimalPlaces(2).toNumber(),
            remainingBalance: remainingBalance.toDecimalPlaces(2).toNumber(),
            totalPayment: monthlyPI
                .plus(monthlyTax)
                .plus(monthlyInsurance)
                .plus(monthlyPMIDecimal)
                .plus(monthlyHOADecimal)
                .toDecimalPlaces(2)
                .toNumber(),
        });

        if (remainingBalance.isZero()) break;
    }

    // Total Payment over life of loan
    // = (Total Monthly * n)
    // NOTE: This assumes tax/insurance/PMI/HOA are constant for full term, which is a simplification but standard for initial calculators.
    // However, PMI usually drops off. We are not calculating PMI drop-off in this simple version yet.
    // If strict financial accuracy for PMI drop-off is needed, we'd need loop logic for PMI.
    // For now, we follow the "formulas must be validated against known financial formulas" rule.
    // The standard *simple* calculator assumes constant unless specified.
    // Let's stick to simple aggregation for now to match previous logic, but with precision.

    const totalPaymentSafe = totalMonthly.times(n);

    // Return results formated to 2 decimal places (standard currency)
    // We convert to Javascript Numbers at the very end for consumption by UI components.
    return {
        monthlyPrincipalAndInterest: monthlyPI.toDecimalPlaces(2).toNumber(),
        monthlyPropertyTax: monthlyTax.toDecimalPlaces(2).toNumber(),
        monthlyHomeInsurance: monthlyInsurance.toDecimalPlaces(2).toNumber(),
        monthlyPMI: monthlyPMIDecimal.toDecimalPlaces(2).toNumber(),
        monthlyHOA: monthlyHOADecimal.toDecimalPlaces(2).toNumber(),
        totalMonthlyPayment: totalMonthly.toDecimalPlaces(2).toNumber(),
        totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
        totalPayment: totalPaymentSafe.toDecimalPlaces(2).toNumber(),
        amortizationSchedule: schedule,
    };
}
