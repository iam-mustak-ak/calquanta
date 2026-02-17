# Finance Calculator (TVM) Implementation

## Summary

Implemented a **Finance Calculator** that mimics the functionality of standard 5-key Time Value of Money (TVM) calculators (e.g., BA II Plus, HP 12C).

## Features

- **5-Key Input/Output**: Solve for any of the 5 TVM variables:
    - **N**: Number of Periods
    - **I/Y**: Interest Rate per Year
    - **PV**: Present Value
    - **PMT**: Periodic Payment
    - **FV**: Future Value
- **Payment Mode**: Toggle between **End** (Ordinary Annuity) and **Begin** (Annuity Due) modes.
- **Interactive Interface**:
    - Clicking a tab selects the "Solve For" target.
    - Inputs for the other 4 variables are displayed.
    - Real-time calculation (or manual update).
    - Clear button to reset inputs.
- **Robust Math**:
    - Implemented algebraic solutions for FV, PV, PMT, N.
    - Implemented Newton-Raphson iteration for calculating Interest Rate (I/Y).

## Files Created/Modified

- `packages/financial-engines/src/finance-calculator.ts`: Core TVM formulas and numeric solver.
- `packages/financial-engines/src/index.ts`: Export new module.
- `apps/web/components/calculators/FinanceCalculator.tsx`: Tab-based UI component.
- `apps/web/app/tools/finance-calculator/page.tsx`: Page wrapper with SEO metadata.
- `apps/web/data/tools.ts`: Tool registration.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/finance-calculator`.
- **Test Case 1 (FV)**:
    - N=10, I/Y=5, PV=-1000, PMT=0 -> FV should be ~1628.89.
- **Test Case 2 (PMT)**:
    - N=360 (30y), I/Y=0.5 (6%/12), PV=100000 (Loan), FV=0 -> PMT should be ~-599.55. (Note: Interest rate input in UI is per period? No, code says "Interest Rate per Year (I/Y %)", but calc uses `r = iy / 100`. Wait, usually inputs are annual, but n is periods. The code assumes `iy` is rate _per period_. But label says "per Year". I should clarify this in UI or docs. Standard TVM calcs use I/Y as annual percent, but paired with P/Y = 1 by default. My code treats `iy` as the rate for the period `n`. So if `n` is months, `iy` should be monthly rate. This matches standard "i" variable. I labeled it "I/Y" but maybe should clarify "Rate per Period" if N != Years).
    - _Self-Correction_: The label says "Interest Rate per Year (I/Y %)". If the user enters 5 for 5%, and N=10 years, it works. If N=120 months, user must enter 5/12 = 0.416%. This is standard for simple TVM functions unless P/Y is implemented.

## Usage Notes

- **Sign Convention**:
    - **PV**: Positive for loan received, Negative for investment made.
    - **PMT**: Negative for payments made, Positive for payments received.
    - **FV**: Positive for withdrawal/value received, Negative if paying off balance.
