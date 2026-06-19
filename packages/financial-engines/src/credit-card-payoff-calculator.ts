export interface CreditCardPayoffInput {
    balance: number;
    interestRate: number; // Annual %
    monthlyPayment?: number;
    payoffMonths?: number;
}

export interface CreditCardPayoffResult {
    monthlyPayment: number;
    totalInterest: number;
    totalAmount: number;
    monthsToPayoff: number;
    payoffDate: Date;
    schedule: Array<{
        month: number;
        payment: number;
        principal: number;
        interest: number;
        remainingBalance: number;
    }>;
}

/**
 * Calculates credit card payoff details.
 * If monthlyPayment is provided, it calculates monthsToPayoff.
 * If payoffMonths is provided, it calculates required monthlyPayment.
 */
export function calculateCreditCardPayoff(
    input: CreditCardPayoffInput,
): CreditCardPayoffResult {
    const { balance, interestRate } = input;
    const monthlyRate = interestRate / 100 / 12;

    let monthlyPayment = input.monthlyPayment || 0;
    let monthsToPayoff = input.payoffMonths || 0;

    if (input.payoffMonths && !input.monthlyPayment) {
        // Calculate required monthly payment for a target month count
        if (monthlyRate === 0) {
            monthlyPayment = balance / monthsToPayoff;
        } else {
            monthlyPayment =
                (balance *
                    monthlyRate *
                    Math.pow(1 + monthlyRate, monthsToPayoff)) /
                (Math.pow(1 + monthlyRate, monthsToPayoff) - 1);
        }
    } else if (input.monthlyPayment && !input.payoffMonths) {
        // Calculate months to payoff for a fixed monthly payment
        if (monthlyPayment <= balance * monthlyRate) {
            throw new Error(
                "Monthly payment must be greater than monthly interest.",
            );
        }

        if (monthlyRate === 0) {
            monthsToPayoff = Math.ceil(balance / monthlyPayment);
        } else {
            const numerator =
                Math.log(monthlyPayment) -
                Math.log(monthlyPayment - balance * monthlyRate);
            const denominator = Math.log(1 + monthlyRate);
            monthsToPayoff = Math.ceil(numerator / denominator);
        }
    } else {
        throw new Error(
            "Either monthlyPayment or payoffMonths must be provided.",
        );
    }

    const schedule = [];
    let remainingBalance = balance;
    let totalInterest = 0;

    for (let month = 1; month <= monthsToPayoff; month++) {
        const interest = remainingBalance * monthlyRate;
        const payment = Math.min(monthlyPayment, remainingBalance + interest);
        const principal = payment - interest;

        remainingBalance -= principal;
        totalInterest += interest;

        schedule.push({
            month,
            payment,
            principal,
            interest,
            remainingBalance: Math.max(0, remainingBalance),
        });

        if (remainingBalance <= 0) break;
    }

    const totalAmount = balance + totalInterest;
    const payoffDate = new Date();
    payoffDate.setMonth(payoffDate.getMonth() + monthsToPayoff);

    return {
        monthlyPayment,
        totalInterest,
        totalAmount,
        monthsToPayoff,
        payoffDate,
        schedule,
    };
}
