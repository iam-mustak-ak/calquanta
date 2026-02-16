# Mortgage Calculator Enhanced Input Fields

## Summary

The Mortgage Calculator has been updated to include optional fields for additional costs and their annual increase rates.

## Changes

1.  **Updated Data Models (`@workspace/financial-engines`)**:
    - `MortgageInput`: Added optional fields for `otherCosts`, `propertyTaxIncreaseRate`, `homeInsuranceIncreaseRate`, `hoaFeeIncreaseRate`, and `otherCostsIncreaseRate`.
    - `MortgageResult`: Added fields for monthly costs of all types and lifetime totals.
2.  **Enhanced Calculation Logic**:
    - Updated `calculateMortgage` to handle annual percentage increases for Property Tax, Home Insurance, HOA Fees, and Other Costs.
    - These increases are applied annually (every 12 months) in the amortization schedule.
3.  **UI Updates (`MortgageCalculator.tsx`)**:
    - Added input fields for **PMI**, **HOA Fees**, **Other Costs**, and their respective **annual increase rates**.
    - Updated the **Pie Chart** to display all cost components (PMI, HOA, Other Costs) with distinct colors.
    - Updated the **Payment Breakdown** list to show detailed monthly estimates for all categories.

## Verification

- Run `pnpm dev`.
- Navigate to the Mortgage Calculator.
- Enter values for "Variable Costs & Increases".
- Verify that the "Monthly Payment" and "Payment Breakdown" update correctly.
- Check the "Full Amortization Schedule" to confirm that payments increase over time if rates are set > 0%.
