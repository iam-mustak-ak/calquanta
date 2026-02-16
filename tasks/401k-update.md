# 401(k) Retirement Calculator Updates

## Summary

The **401(k) Retirement Calculator** has been updated to include advanced fields and more accurate calculations as requested.

## Changes Implemented

1.  **Logic (`@workspace/financial-engines`)**:
    - Added `lifeExpectancy` to input.
    - Added `inflationRate` to input.
    - Added `employerMatchLimit` (e.g., match up to 5% of salary) alongside `employerMatchPercent` (e.g., 50% match).
    - Updated calculation to handle inflation and output `finalBalanceInflationAdjusted` and `monthlyRetirementIncomeInflationAdjusted`.
    - Updated `calculate401k` function to use new logic.

2.  **UI Component (`apps/web/components/calculators/Retirement401kCalculator.tsx`)**:
    - Added inputs for:
        - Life Expectancy (default 85)
        - Employer Match Limit (% of salary)
        - Inflation Rate (default 3%)
    - Added "Basic Info" and "Projections" sections for better organization.
    - Added "Clear Inputs" button.
    - Updated Summary Card to show **Inflation Adjusted** results alongside nominal values.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/401k-retirement-calculator`.
- Test:
    - Set Inflation Rate to 3%.
    - Check "Inflation Adjusted" balance (should be lower than main balance).
    - Set Employer Match 50% up to 6%.
    - Verify calculations seem reasonable.
