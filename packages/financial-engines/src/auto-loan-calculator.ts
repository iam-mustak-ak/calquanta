import Decimal from "decimal.js";

export interface AutoLoanInput {
    vehiclePrice: number;
    downPayment: number;
    tradeInValue: number;
    interestRate: number; // Percent
    loanTermMonths: number;
    salesTaxRate: number; // Percent
    fees: number; // e.g. Doc, Title, Reg
}

export interface AutoLoanResult {
    monthlyPayment: number;
    totalPrincipal: number; // Amount Financed
    totalInterest: number;
    totalTax: number;
    totalCost: number; // Total Paid (Principal + Interest)
    amortizationSchedule: AutoLoanPayment[];
}

export interface AutoLoanPayment {
    paymentNumber: number;
    paymentDate: Date; // Calculated starting from next month
    principalPayload: number;
    interestPayload: number;
    remainingBalance: number;
    totalPayment: number;
}

export function calculateAutoLoan(input: AutoLoanInput): AutoLoanResult {
    const {
        vehiclePrice,
        downPayment,
        tradeInValue,
        interestRate,
        loanTermMonths,
        salesTaxRate,
        fees,
    } = input;

    // 1. Calculate Taxable Amount (Vehicle Price - Trade-in)
    // Note: Tax rules vary by state, but taxing the difference is common.
    const taxableAmount = Math.max(0, vehiclePrice - tradeInValue);
    const taxAmount = new Decimal(taxableAmount).times(salesTaxRate).div(100);

    // 2. Calculate Total Upfront Cost (Price + Tax + Fees)
    const totalUpfrontCost = new Decimal(vehiclePrice)
        .plus(taxAmount)
        .plus(fees);

    // 3. Calculate Amount Financed
    // Amount Financed = Total Upfront Cost - Down Payment - Trade-in Value
    // Note: Trade-in value is subtracted from the price, effectively acting as payment.
    // If trade-in is already subtracted for tax base, we still need to subtract its value from the total due.
    // Wait, trade-in reduces the *loan*, not just the tax base.
    // Total Price = Vehicle Price + Tax + Fees
    // Loan Amount = Total Price - Down Payment - Trade-in
    let amountFinanced = totalUpfrontCost
        .minus(downPayment)
        .minus(tradeInValue);

    if (amountFinanced.lt(0)) {
        amountFinanced = new Decimal(0);
    }

    const P = amountFinanced;
    const annualRate = new Decimal(interestRate).div(100);
    const monthlyRate = annualRate.div(12);
    const n = new Decimal(loanTermMonths);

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

    // Amortization Schedule
    const schedule: AutoLoanPayment[] = [];
    let remainingBalance = P;
    let totalInterest = new Decimal(0);
    const currentDate = new Date(); // Start from today

    for (let i = 1; i <= n.toNumber(); i++) {
        // Interest
        const interest = remainingBalance.times(monthlyRate);
        // Principal
        let principal = monthlyPayment.minus(interest);

        // Adjust for last payment
        if (remainingBalance.minus(principal).lt(0.01)) {
            principal = remainingBalance;
        }

        remainingBalance = remainingBalance.minus(principal);
        if (remainingBalance.lt(0)) {
            remainingBalance = new Decimal(0);
        }

        totalInterest = totalInterest.plus(interest);

        // Date
        const paymentDate = new Date(currentDate);
        paymentDate.setMonth(currentDate.getMonth() + i);

        schedule.push({
            paymentNumber: i,
            paymentDate: paymentDate,
            principalPayload: principal.toDecimalPlaces(2).toNumber(),
            interestPayload: interest.toDecimalPlaces(2).toNumber(),
            remainingBalance: remainingBalance.toDecimalPlaces(2).toNumber(),
            totalPayment: monthlyPayment.toDecimalPlaces(2).toNumber(),
        });

        if (remainingBalance.isZero()) break;
    }

    const totalCost = P.plus(totalInterest);

    return {
        monthlyPayment: monthlyPayment.toDecimalPlaces(2).toNumber(),
        totalPrincipal: P.toDecimalPlaces(2).toNumber(),
        totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
        totalTax: taxAmount.toDecimalPlaces(2).toNumber(),
        totalCost: totalCost.toDecimalPlaces(2).toNumber(),
        amortizationSchedule: schedule,
    };
}
