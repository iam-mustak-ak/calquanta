# 401(k) Retirement Calculator Implementation

## Summary

The **401(k) Retirement Calculator** has been successfully implemented and integrated into the CalQuanta application.

## Components Created

1.  **Logic (`@workspace/financial-engines`)**:
    - `retirement-401k-calculator.ts`: Contains the `calculate401k` function.
    - Simulates annual salary increases, employee+employer contributions, and investment growth.
    - Outputs final balance, total contributions, total growth, and monthly retirement income estimate (4% rule).
    - Exported via `index.ts`.

2.  **UI Component (`apps/web/components/calculators/Retirement401kCalculator.tsx`)**:
    - Inputs for:
        - Current Age / Retirement Age
        - Current Balance / Annual Salary
        - Contribution % / Employer Match %
        - Annual Return % / Salary Increase %
    - **Visualization**: Interactive Area Chart showing projected balance growth over time.
    - **Summary Card**: Displays Projected Balance at Retirement and Estimated Monthly Income.
    - **Breakdown Table**: Shows key metrics every 5 years.
    - **Actions**: "Download Plan" (PDF), "Export CSV", and "Print" functionality.

3.  **Page (`apps/web/app/tools/401k-retirement-calculator/page.tsx`)**:
    - Dedicated page for the tool with SEO metadata.
    - Integrated `Retirement401kCalculator` component.
    - Print-friendly layout.

4.  **Registry (`apps/web/data/tools.ts`)**:
    - Updated the `href` for the "401k Retirement Planner" entry to point to `/tools/401k-retirement-calculator`.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/401k-retirement-calculator`.
- Test with inputs: 30yo, Retiring at 65, $85k salary, 10% contrib + 3% match.
- Verify chart growth and "Projected Balance".
- Test "Download Plan", "Export CSV", and "Print" buttons.
