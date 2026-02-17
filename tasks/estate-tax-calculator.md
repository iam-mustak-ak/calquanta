# Estate Tax Calculator Implementation

## Summary

Implemented a new **Estate Tax Calculator** to help users estimate their Federal Estate Tax liability and the amount their heirs will inherit.

## Features

- **Inputs**:
    - **Assets**: Residence, Investments, Cash/Savings, Vehicles, Retirement Plans, Life Insurance, Other Assets.
    - **Liabilities & Deductions**: Debts, Funeral/Admin Expenses, Charitable Contributions, State Estate Taxes, Spousal Deduction.
    - **Exemptions**: Lifetime Gifted Amount, Tax Year Selection (2024/2025).
- **Outputs**:
    - Gross Estate Value.
    - Taxable Estate Value.
    - Federal Tax Liability.
    - Effective Tax Rate.
    - Heirs Inheritance Amount.
    - Remaining Exemption.
- **Visuals**:
    - Pie chart visualizing Heirs Share vs. Taxes vs. Deductions.
    - Summary cards for quick insights.

## Files Created/Modified

- `packages/financial-engines/src/estate-tax-calculator.ts`: Core calculation logic with detailed breakdown.
- `packages/financial-engines/src/index.ts`: Export new module.
- `apps/web/components/calculators/EstateTaxCalculator.tsx`: UI Component with detailed input form.
- `apps/web/app/tools/estate-tax-calculator/page.tsx`: Page wrapper with SEO.
- `apps/web/data/tools.ts`: Updated tool link.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/estate-tax-calculator`.
- Test scenarios:
    - High Assets + High Debts -> Lower Net Estate.
    - Assets < Exemption -> Tax $0.
    - Assets > Exemption -> Tax 40% of excess.
