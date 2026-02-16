# Clear Inputs Feature

## Summary

Added a "Clear Inputs" button to all financial calculators to allow users to easily reset all fields to their default or zero states.

## Changes Implemented

1.  **Amortization Calculator** (`AmortizationCalculator.tsx`):
    - Added button to reset `loanAmount`, `interestRate`, `loanTermYears`, and `startDate`.
2.  **Auto Loan Calculator** (`AutoLoanCalculator.tsx`):
    - Added button to reset `vehiclePrice`, `downPayment`, `tradeInValue`, `interestRate`, `loanTermMonths`, `salesTaxRate`, and `fees`.
3.  **Compound Interest Calculator** (`CompoundInterestCalculator.tsx`):
    - Added button to reset `initialDeposit`, `monthlyContribution`, `interestRate`, and `years`.
4.  **Mortgage Calculator** (`MortgageCalculator.tsx`):
    - Added button to reset `homePrice`, `downPayment`, `downPaymentPercent`, and all `otherInput` fields (rates, taxes, insurance, etc.).

## Verification

- Run `pnpm dev`.
- Visit each calculator:
    - `/tools/amortization-schedule`
    - `/tools/auto-loan-calculator`
    - `/tools/compound-interest-calculator`
    - `/tools/mortgage-calculator`
- Enter data into fields.
- Click "Clear Inputs".
- Verify all fields reset to 0 or defaults.
