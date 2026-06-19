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

    yearlyBreakdown.push({
        age: currentAge,
        year: currentYear,
        contribution: 0,
        interest: 0,
        balance: parseFloat(startingBalance.toFixed(2)),
        totalContributions: parseFloat(startingBalance.toFixed(2)),
    });

    for (let i = 1; i <= years; i++) {
        const interestEarned = balance * r;
        balance += interestEarned + annualContribution;
        totalContributions += annualContribution;
        totalInterest += interestEarned;

        yearlyBreakdown.push({
            age: currentAge + i,
            year: currentYear + i,
            contribution: annualContribution,
            interest: parseFloat(interestEarned.toFixed(2)),
            balance: parseFloat(balance.toFixed(2)),
            totalContributions: parseFloat(totalContributions.toFixed(2)),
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
