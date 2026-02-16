import Decimal from "decimal.js";

export interface Retirement401kInput {
    currentAge: number;
    retirementAge: number;
    lifeExpectancy: number;
    currentBalance: number;
    annualSalary: number;
    contributionPercent: number;
    employerMatchPercent: number; // e.g. 50% match
    employerMatchLimit: number; // e.g. up to 6% of salary
    annualReturnRate: number;
    salaryIncreaseRate: number;
    inflationRate: number;
}

export interface Yearly401kBreakdown {
    age: number;
    balance: number;
    balanceInflationAdjusted: number;
    totalContributions: number;
    totalInterest: number;
    salary: number;
}

export interface Retirement401kResult {
    finalBalance: number;
    finalBalanceInflationAdjusted: number;
    totalContributions: number;
    totalInterest: number;
    yearlyBreakdown: Yearly401kBreakdown[];
    monthlyRetirementIncome: number;
    monthlyRetirementIncomeInflationAdjusted: number;
}

export function calculate401k(
    input: Retirement401kInput,
): Retirement401kResult {
    const {
        currentAge,
        retirementAge,
        lifeExpectancy,
        currentBalance,
        annualSalary,
        contributionPercent,
        employerMatchPercent,
        employerMatchLimit,
        annualReturnRate,
        salaryIncreaseRate,
        inflationRate,
    } = input;

    let balance = new Decimal(currentBalance);
    let salary = new Decimal(annualSalary);
    let totalContributions = new Decimal(currentBalance);
    let totalInterest = new Decimal(0);

    const yearsToRetire = retirementAge - currentAge;
    const monthsToRetire = yearsToRetire * 12;

    const monthlyReturnRate = new Decimal(annualReturnRate).div(100).div(12);
    const monthlyInflationRate = new Decimal(inflationRate).div(100).div(12);

    const breakdown: Yearly401kBreakdown[] = [];
    let currentSalaryMonthly = salary.div(12);
    let inflationFactor = new Decimal(1); // Denominator to adjust for inflation (starts at 1)

    for (let m = 1; m <= monthsToRetire; m++) {
        // Annual Updates (Salary Increase)
        if (m > 1 && (m - 1) % 12 === 0) {
            const increaseFactor = new Decimal(salaryIncreaseRate)
                .div(100)
                .plus(1);
            salary = salary.times(increaseFactor);
            currentSalaryMonthly = salary.div(12);
        }

        // Inflation Update (Monthly)
        inflationFactor = inflationFactor.times(monthlyInflationRate.plus(1));

        // Employee Contribution
        const employeeContrib = currentSalaryMonthly.times(
            new Decimal(contributionPercent).div(100),
        );

        // Employer Match Calculation
        // Match base is the lesser of: Employee Contrib % vs Match Limit %
        const effectiveMatchPercent = Math.min(
            contributionPercent,
            employerMatchLimit,
        );
        // Employer contributes [MatchPercent] of the [EffectiveBase]
        // E.g. 50% of (up to 6% of Salary). If I do 10%, base is 6%. Employer adds 50% * 6% * Salary.
        const employerContrib = currentSalaryMonthly
            .times(effectiveMatchPercent)
            .div(100)
            .times(new Decimal(employerMatchPercent).div(100));

        const totalMonthlyContrib = employeeContrib.plus(employerContrib);

        // Growth
        const growth = balance.times(monthlyReturnRate);

        // Update Balance
        balance = balance.plus(growth).plus(totalMonthlyContrib);

        totalContributions = totalContributions.plus(totalMonthlyContrib);
        totalInterest = totalInterest.plus(growth);

        // Record Breakdown
        if (m % 12 === 0 || m === monthsToRetire) {
            const currentAgeInLoop = currentAge + Math.ceil(m / 12);
            breakdown.push({
                age: currentAgeInLoop,
                balance: balance.toDecimalPlaces(2).toNumber(),
                balanceInflationAdjusted: balance
                    .div(inflationFactor)
                    .toDecimalPlaces(2)
                    .toNumber(),
                totalContributions: totalContributions
                    .toDecimalPlaces(2)
                    .toNumber(),
                totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
                salary: salary.toDecimalPlaces(2).toNumber(),
            });
        }
    }

    // Retirement Income Calculation
    // Use Life Expectancy to determine drawdown period, but ensure at least 15 years to be safe/standard
    const yearsInRetirement = Math.max(15, lifeExpectancy - retirementAge);
    // Simple drawdown: Balance / Months in Retirement (ignoring growth during retirement for simplicity of "Estimated Income" or stick to 4% rule)
    // The prompt image implies a sophisticated tool. The 4% rule is standard for "Safe Withdrawal".
    // Alternatively, an annuity calculation: PMT = Balance * (r(1+r)^n)/((1+r)^n - 1)
    // Let's use 4% rule as "Safe Sustainable Income" but ALSO provide a "Fixed Term Depletion" income if requested.
    // Let's stick to 4% rule as primary output, it's the gold standard for "Retirement Income".
    // BUT user provided "Life Expectancy". This strongly implies "I want to spend it all by age X".
    // So let's calculate the Annuity Payment over (LifeExpectancy - RetAge) assuming conservative post-retirement return (e.g. 4% return).

    // Let's assume 4% growth during retirement.
    const retirementMonthlyRate = new Decimal(4).div(100).div(12); // Conservative 4% post-retirement
    const retirementMonths = yearsInRetirement * 12;

    // PMT Formula: P * i / (1 - (1+i)^-n)
    let monthlyIncome = new Decimal(0);
    if (retirementMonthlyRate.eq(0)) {
        monthlyIncome = balance.div(retirementMonths);
    } else {
        const factor = new Decimal(1).minus(
            retirementMonthlyRate.plus(1).pow(-retirementMonths),
        );
        monthlyIncome = balance.times(retirementMonthlyRate).div(factor);
    }

    const finalBalanceInflationAdjusted = balance.div(inflationFactor);
    const monthlyIncomeInflationAdjusted = monthlyIncome.div(inflationFactor);

    return {
        finalBalance: balance.toDecimalPlaces(2).toNumber(),
        finalBalanceInflationAdjusted: finalBalanceInflationAdjusted
            .toDecimalPlaces(2)
            .toNumber(),
        totalContributions: totalContributions
            .minus(currentBalance)
            .toDecimalPlaces(2)
            .toNumber(),
        totalInterest: totalInterest.toDecimalPlaces(2).toNumber(),
        yearlyBreakdown: breakdown,
        monthlyRetirementIncome: monthlyIncome.toDecimalPlaces(2).toNumber(),
        monthlyRetirementIncomeInflationAdjusted: monthlyIncomeInflationAdjusted
            .toDecimalPlaces(2)
            .toNumber(),
    };
}
