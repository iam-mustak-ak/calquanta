export interface SalaryInput {
    annualSalary: number;
    filingStatus: "single" | "married_filing_jointly" | "head_of_household";
    stateTaxRate?: number; // Simplified for MVP: flat percentage or user input
    cityTaxRate?: number;
    preTaxDeductions?: number; // e.g. 401k
    postTaxDeductions?: number; // e.g. Roth IRA
}

export type SalaryFrequency =
    | "year"
    | "month"
    | "bi-weekly"
    | "weekly"
    | "day"
    | "hour";

export interface DetailedSalaryInput {
    amount: number;
    frequency: SalaryFrequency;
    hoursPerWeek?: number;
    daysPerWeek?: number;
    holidaysPerYear?: number;
    vacationDaysPerYear?: number;
}

export const calculateAnnualSalary = (input: DetailedSalaryInput): number => {
    const {
        amount,
        frequency,
        hoursPerWeek = 40,
        daysPerWeek = 5,
        holidaysPerYear = 0,
        vacationDaysPerYear = 0,
    } = input;

    switch (frequency) {
        case "year":
            return amount;
        case "month":
            return amount * 12;
        case "bi-weekly":
            return amount * 26;
        case "weekly":
            return amount * 52;
        case "day": {
            const totalWorkingDays =
                52 * daysPerWeek - holidaysPerYear - vacationDaysPerYear;
            return amount * Math.max(0, totalWorkingDays);
        }
        case "hour": {
            // Assuming holidays and vacation days are UNPAID if entered here,
            // or simply that we calculate total working hours.
            // If they are paid, user should probably enter them as '0' or we default to standard 2080.
            // But aligned with "day" logic:
            const hoursPerDay =
                daysPerWeek > 0 ? hoursPerWeek / daysPerWeek : 0;
            const totalWorkingDays =
                52 * daysPerWeek - holidaysPerYear - vacationDaysPerYear;
            return amount * Math.max(0, totalWorkingDays * hoursPerDay);
        }
        default:
            return 0;
    }
};

export interface PayFrequencyBreakdown {
    annual: number;
    monthly: number;
    semiMonthly: number;
    biWeekly: number;
    weekly: number;
    daily: number; // Assuming 260 work days
    hourly: number; // Assuming 2080 work hours
}

export interface SalaryResult {
    grossPay: PayFrequencyBreakdown;
    federalTax: PayFrequencyBreakdown;
    stateTax: PayFrequencyBreakdown;
    ficaTax: PayFrequencyBreakdown; // Social Security + Medicare
    totalTax: PayFrequencyBreakdown;
    netPay: PayFrequencyBreakdown;
    effectiveTaxRate: number;
    marginalTaxRate: number;
}

// 2026 Federal Tax Brackets (Simplified for Single/Married Jointly/HoH)
// Source: IRS Revenue Procedure 2025-34 (for 2026 tax year)
const TAX_BRACKETS_2026: Record<
    "single" | "married_filing_jointly" | "head_of_household",
    { limit: number; rate: number }[]
> = {
    single: [
        { limit: 11925, rate: 0.1 },
        { limit: 48475, rate: 0.12 },
        { limit: 103350, rate: 0.22 },
        { limit: 197300, rate: 0.24 },
        { limit: 250525, rate: 0.32 },
        { limit: 626350, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
    ],
    married_filing_jointly: [
        { limit: 23850, rate: 0.1 },
        { limit: 96950, rate: 0.12 },
        { limit: 206700, rate: 0.22 },
        { limit: 394600, rate: 0.24 },
        { limit: 501050, rate: 0.32 },
        { limit: 731200, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
    ],
    head_of_household: [
        { limit: 17000, rate: 0.1 },
        { limit: 64900, rate: 0.12 },
        { limit: 103350, rate: 0.22 },
        { limit: 197300, rate: 0.24 },
        { limit: 250500, rate: 0.32 },
        { limit: 626350, rate: 0.35 },
        { limit: Infinity, rate: 0.37 },
    ],
};

const STANDARD_DEDUCTION_2026 = {
    single: 15000,
    married_filing_jointly: 30000,
    head_of_household: 22500,
};

const FICA_RATES = {
    socialSecurity: 0.062,
    medicare: 0.0145,
    socialSecurityLimit: 168600, // 2026 limit
    additionalMedicareThreshold: {
        single: 200000,
        married_filing_jointly: 250000,
        head_of_household: 200000,
    },
    additionalMedicareRate: 0.009,
};

export const calculateSalary = (input: SalaryInput): SalaryResult => {
    const {
        annualSalary,
        filingStatus,
        stateTaxRate = 0,
        cityTaxRate = 0,
        preTaxDeductions = 0,
        postTaxDeductions = 0,
    } = input;

    // Gross Pay
    const grossPay = annualSalary;

    // Deductions (Pre-tax)
    const taxableIncome = Math.max(
        0,
        grossPay - preTaxDeductions - STANDARD_DEDUCTION_2026[filingStatus],
    );

    // Federal Tax Calculation
    let federalTax = 0;
    let marginalTaxRate = 0;
    let previousLimit = 0;

    const brackets = TAX_BRACKETS_2026[filingStatus];

    for (const bracket of brackets) {
        if (taxableIncome > previousLimit) {
            const taxableAmount =
                Math.min(taxableIncome, bracket.limit) - previousLimit;
            federalTax += taxableAmount * bracket.rate;
            marginalTaxRate = bracket.rate;
            previousLimit = bracket.limit;
        } else {
            break;
        }
    }

    // FICA Tax Calculation
    const socialSecurityTax =
        Math.min(grossPay, FICA_RATES.socialSecurityLimit) *
        FICA_RATES.socialSecurity;
    let medicareTax = grossPay * FICA_RATES.medicare;

    if (grossPay > FICA_RATES.additionalMedicareThreshold[filingStatus]) {
        medicareTax +=
            (grossPay - FICA_RATES.additionalMedicareThreshold[filingStatus]) *
            FICA_RATES.additionalMedicareRate;
    }

    const ficaTaxTotal = socialSecurityTax + medicareTax;

    // State Tax Calculation (Simplified)
    // Applied to Adjusted Gross Income (AGI) which is usually Gross - Pre-tax Deductions
    // Assuming simple flat rate or effective rate provided by input
    // State tax usually applies to (Gross - PreTaxDeductions) or (Gross - Standard Deduction - PreTax) depending on state
    // For simplicity, we'll apply it to (Gross - PreTaxDeductions) as a generic approximation
    const stateTaxableIncome = Math.max(0, grossPay - preTaxDeductions);
    const stateTax = stateTaxableIncome * (stateTaxRate / 100);
    const cityTax = stateTaxableIncome * (cityTaxRate / 100); // Usually local tax is on gross but varies

    const totalTax = federalTax + ficaTaxTotal + stateTax + cityTax;
    const netPayAnnual =
        grossPay - totalTax - postTaxDeductions - preTaxDeductions; // Pre-tax is deducted from gross but not part of tax? Wait.
    // Clarification: Pre-tax usually reduces TAXABLE income, but it is ALSO money taken out of the paycheck.
    // So Net Pay = Gross - Taxes - PreTaxDeductions - PostTaxDeductions.

    const createBreakdown = (annualAmount: number): PayFrequencyBreakdown => ({
        annual: annualAmount,
        monthly: annualAmount / 12,
        semiMonthly: annualAmount / 24,
        biWeekly: annualAmount / 26,
        weekly: annualAmount / 52,
        daily: annualAmount / 260,
        hourly: annualAmount / 2080,
    });

    return {
        grossPay: createBreakdown(grossPay),
        federalTax: createBreakdown(federalTax),
        stateTax: createBreakdown(stateTax + cityTax), // Combining state and local for display simply
        ficaTax: createBreakdown(ficaTaxTotal),
        totalTax: createBreakdown(totalTax),
        netPay: createBreakdown(netPayAnnual),
        effectiveTaxRate: grossPay > 0 ? (totalTax / grossPay) * 100 : 0,
        marginalTaxRate: marginalTaxRate * 100,
    };
};
