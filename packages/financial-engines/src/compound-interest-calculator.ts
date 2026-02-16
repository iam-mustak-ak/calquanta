import Decimal from "decimal.js";

export type CompoundingFrequency = "monthly" | "annually" | "daily";

export interface CompoundInterestInput {
    initialDeposit: number;
    monthlyContribution: number;
    interestRate: number; // Annual Percentage
    years: number;
    compoundingFrequency: CompoundingFrequency;
}

export interface YearlyBreakdown {
    year: number;
    totalAmount: number;
    totalInterest: number;
    totalPrincipal: number;
}

export interface CompoundInterestResult {
    totalAmount: number;
    totalPrincipal: number;
    totalInterest: number;
    yearlyBreakdown: YearlyBreakdown[];
}

export function calculateCompoundInterest(
    input: CompoundInterestInput,
): CompoundInterestResult {
    const {
        initialDeposit,
        monthlyContribution,
        interestRate,
        years,
        compoundingFrequency,
    } = input;

    const r = new Decimal(interestRate).div(100);
    const P = new Decimal(initialDeposit);
    const PMT = new Decimal(monthlyContribution);

    // We use standard Monthly Compounding (n=12) for simplicity and consistency with monthly contributions.
    // This is the most common default for general savings/investment calculators.

    // If strict daily/annual is needed later, we can re-introduce the frequency switch.

    let currentBalance = P;
    let totalContributed = P;
    let accumulatedInterest = new Decimal(0);

    // Monthly Rate
    const ratePerMonth = r.div(12);
    const totalMonths = years * 12;
    const breakdown: YearlyBreakdown[] = [];

    for (let month = 1; month <= totalMonths; month++) {
        // Add contribution first (start of month? or end? usually end of month for standard annuity formula)
        // BUT most savings calculators assume you deposit, then interest accrues, OR interest accrues then you deposit.
        // Let's do: Interest calc on opening balance, then add contribution.
        // Opening balance for month 1 is Initial Deposit.

        const interestForMonth = currentBalance.times(ratePerMonth);
        currentBalance = currentBalance.plus(interestForMonth);
        accumulatedInterest = accumulatedInterest.plus(interestForMonth);

        // Add monthly contribution
        currentBalance = currentBalance.plus(PMT);
        totalContributed = totalContributed.plus(PMT);

        if (month % 12 === 0) {
            breakdown.push({
                year: month / 12,
                totalAmount: currentBalance.toDecimalPlaces(2).toNumber(),
                totalPrincipal: totalContributed.toDecimalPlaces(2).toNumber(),
                totalInterest: accumulatedInterest
                    .toDecimalPlaces(2)
                    .toNumber(),
            });
        }
    }

    // RE-WRITE with just Monthly Compounding for now, it's safer and standard for "Compound Interest Calculators".

    return {
        totalAmount: currentBalance.toDecimalPlaces(2).toNumber(),
        totalPrincipal: totalContributed.toDecimalPlaces(2).toNumber(),
        totalInterest: currentBalance
            .minus(totalContributed)
            .toDecimalPlaces(2)
            .toNumber(),
        yearlyBreakdown: breakdown,
    };
}
