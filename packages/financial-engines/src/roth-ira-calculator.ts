export interface RothIraParams {
    currentAge: number;
    retirementAge: number;
    startingBalance: number;
    annualContribution: number;
    expectedReturn: number; // percentage
    marginalTaxRate: number; // percentage (for comparison with Traditional IRA)
}

export interface YearlyData {
    age: number;
    year: number;
    contribution: number;
    interest: number;
    balance: number;
    totalContributions: number;
}

export interface RothIraResult {
    totalBalance: number;
    totalContributions: number;
    totalInterest: number;
    taxSavings: number; // Estimated tax savings vs Traditional IRA (assuming withdrawals)
    yearlyBreakdown: YearlyData[];
}

export function calculateRothIra({
    currentAge,
    retirementAge,
    startingBalance,
    annualContribution,
    expectedReturn,
    marginalTaxRate,
}: RothIraParams): RothIraResult {
    const years = retirementAge - currentAge;
    const r = expectedReturn / 100;
    const t = marginalTaxRate / 100;

    let balance = startingBalance;
    let totalContributions = startingBalance;
    let totalInterest = 0;
    const yearlyBreakdown: YearlyData[] = [];

    const currentYear = new Date().getFullYear();

    for (let i = 0; i <= years; i++) {
        const yearContribution = i === 0 ? 0 : annualContribution;
        const interestEarned = balance * r;

        balance += interestEarned + yearContribution;
        totalContributions += yearContribution;
        totalInterest += interestEarned;

        yearlyBreakdown.push({
            age: currentAge + i,
            year: currentYear + i,
            contribution: yearContribution,
            interest: parseFloat(interestEarned.toFixed(2)),
            balance: parseFloat(balance.toFixed(2)),
            totalContributions,
        });
    }

    // Tax Savings Calculation:
    // In a Traditional IRA, the entire balance would be taxed at withdrawal.
    // In a Roth IRA, you paid tax upfront, but growth is tax-free.
    // The "savings" here is often visualized as the tax you DON'T pay on the gains.
    const taxSavings = totalInterest * t;

    return {
        totalBalance: parseFloat(balance.toFixed(2)),
        totalContributions: parseFloat(totalContributions.toFixed(2)),
        totalInterest: parseFloat(totalInterest.toFixed(2)),
        taxSavings: parseFloat(taxSavings.toFixed(2)),
        yearlyBreakdown,
    };
}
