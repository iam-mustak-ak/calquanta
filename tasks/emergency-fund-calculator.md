# Emergency Fund Calculator Implementation

## Summary

Implemented a new **Emergency Fund Calculator** to help users determine how much they need to save for unexpected events.

## Features

- **Inputs**:
    - Detailed monthly expenses (Rent, Utilities, Food, Transport, Insurance, Debt, Other).
    - Target coverage duration (1, 3, 6, 9, 12 months).
    - Current savings amount.
- **Outputs**:
    - Target Fund Amount.
    - Monthly Burn Rate.
    - Percentage Funded.
    - Months Covered.
    - Shortfall amount (if any).
- **Visuals**:
    - Progress bar for savings.
    - Pie chart visualizing Current Savings vs. Shortfall.
    - Dynamic goal achievement message (Green checkmark vs. Red shortfall).

## Files Created/Modified

- `packages/financial-engines/src/emergency-fund-calculator.ts`: Core calculation logic.
- `packages/financial-engines/src/index.ts`: Export new module.
- `apps/web/components/calculators/EmergencyFundCalculator.tsx`: UI Component.
- `apps/web/app/tools/emergency-fund-calculator/page.tsx`: Page wrapper with SEO.
- `apps/web/data/tools.ts`: Updated tool link.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/emergency-fund-calculator`.
- Test scenarios:
    - Low expenses, high savings -> Goal Met.
    - High expenses, low savings -> Show Shortfall.
    - Adjust target months -> Target amount updates dynamically.
