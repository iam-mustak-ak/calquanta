import Decimal from "decimal.js";

export interface SimpleLoanInput {
    loanAmount: number;
    interestRate: number; // Annual Percentage
    loanTermYears: number;
    startDate: Date;
}

export interface SimpleLoanResult {
    monthlyPayment: number;
    totalPrincipal: number;
    totalInterest: number;
    totalCost: number;
    payoffDate: Date;
    amortizationSchedule: SimpleLoanPayment[];
}

export interface SimpleLoanPayment {
    paymentNumber: number;
    paymentDate: Date;
    principalPayload: number;
    interestPayload: number;
    remainingBalance: number;
    totalPayment: number;
}

export function calculateSimpleLoan(input: SimpleLoanInput): SimpleLoanResult {
    const { loanAmount, interestRate, loanTermYears, startDate } = input;

    if (loanAmount <= 0 || loanTermYears <= 0) {
        return {
            monthlyPayment: 0,
            totalPrincipal: loanAmount > 0 ? loanAmount : 0,
            totalInterest: 0,
            totalCost: loanAmount > 0 ? loanAmount : 0,
            payoffDate: startDate,
            amortizationSchedule: [],
        };
    }

    const P = new Decimal(loanAmount);
    const annualRate = new Decimal(interestRate).div(100);
    const monthlyRate = annualRate.div(12);
    const n = new Decimal(loanTermYears).times(12);

    let monthlyPayment: Decimal;

    if (monthlyRate.eq(0)) {
        monthlyPayment = P.div(n);
    } else {
        // M = P * (r(1+r)^n) / ((1+r)^n - 1)
        const onePlusRatePowN = monthlyRate.plus(1).pow(n);
        const numerator = monthlyRate.times(onePlusRatePowN);
        const denominator = onePlusRatePowN.minus(1);
        monthlyPayment = P.times(numerator.div(denominator));
    }

    const schedule: SimpleLoanPayment[] = [];
    let remainingBalance = P;
    let totalInterest = new Decimal(0);
    // Ensure we work with a date object copy to avoid mutating the input
    const currentDate = new Date(startDate);

    for (let i = 1; i <= n.toNumber(); i++) {
        // Interest for this month
        const interest = remainingBalance.times(monthlyRate);

        // Principal for this month
        let principal = monthlyPayment.minus(interest);

        let currentTotalPayment = monthlyPayment;
        // Adjust for last payment to avoid negative balance or tiny remainders
        if (remainingBalance.minus(principal).lt(0.01)) {
            principal = remainingBalance;
            currentTotalPayment = principal.plus(interest);
        }

        remainingBalance = remainingBalance.minus(principal);
        if (remainingBalance.lt(0)) {
            remainingBalance = new Decimal(0);
        }

        totalInterest = totalInterest.plus(interest);

        // Calculate payment date
        // Note: This naive month addition handles end-of-month edge cases reasonably well for display purposes,
        // but for strict financial precision closer to actual banking systems, libraries like date-fns are often used.
        // For a general calculator, Date.setMonth is usually acceptable.
        const paymentDate = new Date(currentDate);
        paymentDate.setMonth(currentDate.getMonth() + i);

        schedule.push({
            paymentNumber: i,
            paymentDate: paymentDate,
            principalPayload: principal.toDecimalPlaces(2).toNumber(),
            interestPayload: interest.toDecimalPlaces(2).toNumber(),
            remainingBalance: remainingBalance.toDecimalPlaces(2).toNumber(),
            totalPayment: currentTotalPayment.toDecimalPlaces(2).toNumber(),
        });

        if (remainingBalance.isZero()) break;
    }

    const totalCost = P.plus(totalInterest);
    const lastPaymentDate =
        schedule.length > 0
            ? schedule[schedule.length - 1]!.paymentDate
            : startDate;

    return {
        monthlyPayment: monthlyPayment.toDecimalPlaces(2).toNumber(),
        totalPrincipal: P.toDecimalPlaces(2).toNumber(),
        totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
        totalCost: totalCost.toDecimalPlaces(2).toNumber(),
        payoffDate: lastPaymentDate,
        amortizationSchedule: schedule,
    };
}
