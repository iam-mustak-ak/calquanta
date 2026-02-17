export interface EstateTaxInput {
    // Assets
    realEstate: number;
    investments: number;
    cashAndSavings: number;
    vehiclesAndProperty: number;
    retirementPlans: number;
    lifeInsurance: number;
    otherAssets: number;

    // Liabilities & Deductions
    debts: number;
    funeralAndAdminExpenses: number;
    charitableDeductions: number;
    stateEstateTax: number;
    spousalDeduction: number;

    // Exemption
    lifetimeExemptionUsed: number;
    year: "2024" | "2025";
}

export interface EstateTaxResult {
    grossEstateValue: number;
    totalDeductions: number;
    netEstateValue: number; // Before exemption
    taxableEstate: number; // After exemption
    federalExemption: number;
    remainingExemption: number;
    federalTax: number;
    effectiveTaxRate: number;
    inheritanceAmount: number; // What heirs get
}

const FEDERAL_EXEMPTION_2024 = 13610000;
const FEDERAL_EXEMPTION_2025 = 13990000; // Projected/Adjusted
const TAX_RATE = 0.4; // 40% on amount over exemption

export function calculateEstateTax(input: EstateTaxInput): EstateTaxResult {
    const {
        realEstate,
        investments,
        cashAndSavings,
        vehiclesAndProperty,
        retirementPlans,
        lifeInsurance,
        otherAssets,
        debts,
        funeralAndAdminExpenses,
        charitableDeductions,
        stateEstateTax,
        spousalDeduction,
        lifetimeExemptionUsed,
        year,
    } = input;

    const grossEstateValue =
        realEstate +
        investments +
        cashAndSavings +
        vehiclesAndProperty +
        retirementPlans +
        lifeInsurance +
        otherAssets;

    const totalDeductions =
        debts +
        funeralAndAdminExpenses +
        charitableDeductions +
        stateEstateTax +
        spousalDeduction;

    const netEstateValue = Math.max(0, grossEstateValue - totalDeductions);

    const baseExemption =
        year === "2024" ? FEDERAL_EXEMPTION_2024 : FEDERAL_EXEMPTION_2025;
    const remainingExemption = Math.max(
        0,
        baseExemption - lifetimeExemptionUsed,
    );

    const taxableEstate = Math.max(0, netEstateValue - remainingExemption);

    const federalTax = taxableEstate * TAX_RATE;

    const inheritanceAmount = netEstateValue - federalTax;

    const effectiveTaxRate =
        grossEstateValue > 0 ? (federalTax / grossEstateValue) * 100 : 0;

    return {
        grossEstateValue,
        totalDeductions,
        netEstateValue,
        taxableEstate,
        federalExemption: baseExemption,
        remainingExemption,
        federalTax,
        effectiveTaxRate,
        inheritanceAmount,
    };
}
