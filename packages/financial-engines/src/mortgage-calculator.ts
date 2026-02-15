export interface MortgageInput {
    loanAmount: number;
    interestRate: number;
    loanTermYears: number;
    propertyTax?: number; // Annual
    homeInsurance?: number; // Annual
    pmi?: number; // Monthly Private Mortgage Insurance
    hoaFees?: number; // Monthly
}

export interface MortgageResult {
    monthlyPrincipalAndInterest: number;
    totalMonthlyPayment: number;
    totalInterest: number;
    totalPayment: number;
    amortizationSchedule: AmortizationPayment[];
}

export interface AmortizationPayment {
    paymentNumber: number;
    paymentDate: Date; // Approximate
    principalPayload: number;
    interestPayload: number;
    remainingBalance: number;
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
    const {
        loanAmount,
        interestRate,
        loanTermYears,
        propertyTax = 0,
        homeInsurance = 0,
        pmi = 0,
        hoaFees = 0,
    } = input;

    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTermYears * 12;

    let monthlyPrincipalAndInterest = 0;

    if (interestRate === 0) {
        monthlyPrincipalAndInterest = loanAmount / numberOfPayments;
    } else {
        monthlyPrincipalAndInterest =
            (loanAmount *
                monthlyRate *
                Math.pow(1 + monthlyRate, numberOfPayments)) /
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const monthlyPropertyTax = propertyTax / 12;
    const monthlyHomeInsurance = homeInsurance / 12;

    const totalMonthlyPayment =
        monthlyPrincipalAndInterest +
        monthlyPropertyTax +
        monthlyHomeInsurance +
        pmi +
        hoaFees;

    let remainingBalance = loanAmount;
    let totalInterest = 0;
    const amortizationSchedule: AmortizationPayment[] = [];
    const today = new Date();

    for (let i = 1; i <= numberOfPayments; i++) {
        const interestPayment = remainingBalance * monthlyRate;
        const principalPayment = monthlyPrincipalAndInterest - interestPayment;

        // Ensure we don't overpay principal on last payment due to rounding
        const finalPrincipalPayment =
            remainingBalance < principalPayment
                ? remainingBalance
                : principalPayment;

        remainingBalance -= finalPrincipalPayment;
        totalInterest += interestPayment;

        // Calculate approximate date (simplified, just adding months)
        const paymentDate = new Date(
            today.getFullYear(),
            today.getMonth() + i,
            1,
        );

        amortizationSchedule.push({
            paymentNumber: i,
            paymentDate: paymentDate,
            principalPayload: finalPrincipalPayment,
            interestPayload: interestPayment,
            remainingBalance: Math.max(0, remainingBalance),
        });

        if (remainingBalance <= 0) break;
    }

    // Adjust total payment calculation
    const totalPayment =
        monthlyPrincipalAndInterest * numberOfPayments +
        (monthlyPropertyTax + monthlyHomeInsurance + pmi + hoaFees) *
            numberOfPayments;
    // Note: Total payment usually refers to P&I over the life of the loan + other fees if constant.
    // Ideally, one might just want total P&I + total Interface.
    // Let's stick to P&I total + total Interest for now, user can sum others if needed or we clarify.
    // Actually, totalPayment usually implies everything paid to the lender/servicer.

    return {
        monthlyPrincipalAndInterest,
        totalMonthlyPayment,
        totalInterest,
        totalPayment: totalMonthlyPayment * numberOfPayments, // Simplified assumption that taxes/insurance stay constant
        amortizationSchedule,
    };
}
