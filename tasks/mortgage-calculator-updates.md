# Mortgage Calculator Updates

## Summary

The Mortgage Calculator has been enhanced with several new features as requested.

## Features Added

1.  **Custom Home Price Input**: Users can now type a precise home price value directly, in addition to using the slider.
2.  **Full Amortization Schedule**: A "Full Table" button opens a modal displaying the complete amortization schedule for the loan term.
3.  **Export Functionality**:
    - **PDF Export**: Users can download a PDF report summarizing the loan details and including the amortization schedule.
    - **CSV Export**: Users can export the schedule data to a CSV file for further analysis.
4.  **Reusable Logic**: The export functions (`exportToCSV`, `exportToPDF`) are implemented in `apps/web/lib/exports.ts` and are fully generic, allowing them to be easily reused by other calculator tools in the future.

## Technical Details

- **Dependencies**: `jspdf` and `jspdf-autotable` were added to handle PDF generation.
- **Components**: `MortgageCalculator.tsx` was updated to include new UI elements (buttons, inputs, modal) and state management.
- **Data**: `Tool` interface and data were updated to use strongly typed `LucideIcon` components.

## Verification

- Run `pnpm dev` to test the calculator.
- Try entering a custom home price.
- Click "Full Table" to view the schedule.
- Click "Download PDF Report" and "Export to CSV" to test exports.
