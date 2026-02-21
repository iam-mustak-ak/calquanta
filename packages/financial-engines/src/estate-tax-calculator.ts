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
    year: "2023" | "2024" | "2025" | "2026" | "2027";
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

const FEDERAL_EXEMPTIONS: Record<EstateTaxInput["year"], number> = {
    "2023": 12920000,
    "2024": 13610000,
    "2025": 13990000,
    "2026": 13610000,
    "2027": 13990000,
};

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

    const baseExemption = FEDERAL_EXEMPTIONS[year];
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
