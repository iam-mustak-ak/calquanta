# Student Loan Calculator Implementation

## Overview

Implement a calculator to help users understand their student loan repayment options, including monthly payments, total interest, and the impact of extra payments.

## Features

- **Inputs**:
    - Loan Amount
    - Interest Rate (%)
    - Loan Term (Years)
    - Extra Monthly Payment (Optional)
- **Outputs**:
    - Monthly Payment (Standard vs Actual)
    - Total Interest Paid
    - Total Cost of Loan
    - Payoff Date
    - Savings from Extra Payments (Interest & Time)
- **Visuals**:
    - Pie Chart: Principal vs Interest
    - Summary Cards
- **Logic**:
    - Standard Amortization formula for base payment.
    - Iterative simulation for extra payments impact.

## Files

- `packages/financial-engines/src/student-loan-calculator.ts`: Core logic.
- `apps/web/components/calculators/StudentLoanCalculator.tsx`: UI Component.
- `apps/web/app/tools/student-loan-calculator/page.tsx`: Next.js Page.
- `apps/web/data/tools.ts`: Tool registration.

## Status

- [x] Logic Implemented
- [x] UI Component Created
- [x] Page Created
- [x] Tool Registered
- [ ] Tests Added (Optional but recommended)
