import { addMonths } from "date-fns";

export interface StudentLoanInput {
    loanAmount: number;
    interestRate: number; // Annual Percentage
    loanTermYears: number;
    extraPayment?: number; // Optional extra monthly payment
}

export interface StudentLoanResult {
    monthlyPayment: number; // Required minimum payment
    actualMonthlyPayment: number; // With extra
    totalInterest: number;
    totalPaid: number;
    payoffDate: Date;
    originalPayoffDate: Date; // If no extra payment
    interestSaved: number; // Savings from extra payment
    monthsSaved: number; // Time saved
    schedule: StudentLoanPayment[];
}

export interface StudentLoanPayment {
    month: number;
    date: Date;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
}

export function calculateStudentLoan(
    input: StudentLoanInput,
): StudentLoanResult {
    const { loanAmount, interestRate, loanTermYears, extraPayment = 0 } = input;

    // 1. Calculate Standard Monthly Payment (Amortization Formula)
    // P = (r*PV) / (1 - (1+r)^-n)
    const r = interestRate / 100 / 12; // Monthly interest rate
    const n = loanTermYears * 12; // Total months

    let monthlyPayment: number;
    if (interestRate === 0) {
        monthlyPayment = loanAmount / n;
    } else {
        monthlyPayment = (r * loanAmount) / (1 - Math.pow(1 + r, -n));
    }

    // 2. Generate Schedule with Extra Payments
    const schedule: StudentLoanPayment[] = [];
    let balance = loanAmount;
    let totalInterest = 0;
    let totalPaid = 0;
    const startDate = new Date(); // Assume starts today for simplicity

    // Calculate original payoff date (approx)
    const originalPayoffDate = addMonths(startDate, n);

    let currentMonth = 0;

    // Safety break to prevent infinite loops if something weird happens (e.g. interest > payment)
    const maxMonths = n * 2;

    while (balance > 0.01 && currentMonth < maxMonths) {
        currentMonth++;

        const interest = balance * r;
        totalInterest += interest;

        let principal = monthlyPayment + extraPayment - interest;

        // Handle last payment case
        let actualPayment = monthlyPayment + extraPayment;

        if (principal > balance) {
            principal = balance;
            actualPayment = interest + principal;
        }

        balance -= principal;
        totalPaid += actualPayment;

        schedule.push({
            month: currentMonth,
            date: addMonths(startDate, currentMonth),
            payment: actualPayment,
            principal,
            interest,
            balance: balance > 0 ? balance : 0,
        });
    }

    const payoffDate = addMonths(startDate, currentMonth);

    // Calculate stats without extra payment for comparison
    // Standard total cost = monthlyPayment * n (approx)
    const originalTotalPaid = monthlyPayment * n;
    const originalTotalInterest = originalTotalPaid - loanAmount;

    // Note: This is an approximation. Ideally we'd run two simulation loops.
    // The interest saved is roughly (Original Total Interest - New Total Interest)
    // But since the original calc is formula-based and new one is simulation, small diffs might exist.
    // Let's rely on the simulation for the 'actuals' and formula for 'original' baseline.

    return {
        monthlyPayment,
        actualMonthlyPayment: monthlyPayment + extraPayment,
        totalInterest,
        totalPaid,
        payoffDate,
        originalPayoffDate,
        interestSaved: Math.max(0, originalTotalInterest - totalInterest),
        monthsSaved: Math.max(0, n - currentMonth),
        schedule,
    };
}

export interface LoanPayoffInput {
    balance: number;
    rate: number; // Annual %
    monthlyPayment: number;
}

export interface LoanPayoffResult {
    months: number;
    years: number;
    totalInterest: number;
    totalPaid: number;
    payoffDate: Date;
    schedule: StudentLoanPayment[];
    isUnpayable: boolean;
}

export function calculateLoanPayoff(input: LoanPayoffInput): LoanPayoffResult {
    const { balance: startBalance, rate, monthlyPayment } = input;
    const r = rate / 100 / 12;

    // Check if payment covers interest
    const initialInterest = startBalance * r;
    if (monthlyPayment <= initialInterest) {
        return {
            months: Infinity,
            years: Infinity,
            totalInterest: Infinity,
            totalPaid: Infinity,
            payoffDate: new Date(8640000000000000), // Max date
            schedule: [],
            isUnpayable: true,
        };
    }

    const schedule: StudentLoanPayment[] = [];
    let balance = startBalance;
    let totalInterest = 0;
    let totalPaid = 0;
    let currentMonth = 0;
    const startDate = new Date();

    // Safety break
    const maxMonths = 1200; // 100 years cap

    while (balance > 0.01 && currentMonth < maxMonths) {
        currentMonth++;
        const interest = balance * r;
        totalInterest += interest;

        let principal = monthlyPayment - interest;
        let actualPayment = monthlyPayment;

        if (principal > balance) {
            principal = balance;
            actualPayment = interest + principal;
        }

        balance -= principal;
        totalPaid += actualPayment;

        schedule.push({
            month: currentMonth,
            date: addMonths(startDate, currentMonth),
            payment: actualPayment,
            principal,
            interest,
            balance: balance > 0 ? balance : 0,
        });
    }

    return {
        months: currentMonth,
        years: Number((currentMonth / 12).toFixed(1)),
        totalInterest,
        totalPaid,
        payoffDate: addMonths(startDate, currentMonth),
        schedule,
        isUnpayable: false,
    };
}
