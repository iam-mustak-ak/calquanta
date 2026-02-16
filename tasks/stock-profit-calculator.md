# Stock Profit Calculator Implementation

## Summary

Implemented a new **Stock Profit Calculator** to help users calculate potential profit or loss from buying and selling stocks, including commissions.

## Features

- **Inputs**:
    - Buy Price
    - Sell Price
    - Number of Shares
    - Buy Commission (Optional)
    - Sell Commission (Optional)
- **Outputs**:
    - Net Profit / Loss
    - Return on Investment (ROI)
    - Total Cost
    - Total Proceeds
    - Break-Even Price
- **Visuals**:
    - Dynamic profit/loss profit card (Green/Red).
    - Bar chart comparing Total Cost vs. Total Proceeds.

## Files Created/Modified

- `packages/financial-engines/src/stock-profit-calculator.ts`: Core logic.
- `packages/financial-engines/src/index.ts`: Export new module.
- `apps/web/components/calculators/StockProfitCalculator.tsx`: UI Component.
- `apps/web/app/tools/stock-profit-calculator/page.tsx`: Page wrapper.
- `apps/web/data/tools.ts`: Tool registration.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools/stock-profit-calculator`.
- Test scenarios:
    - Buy $100, Sell $120, 10 shares -> Profit $200.
    - Buy $100, Sell $80, 10 shares -> Loss $200.
    - Add commissions and verify net profit reduces and break-even price increases.
