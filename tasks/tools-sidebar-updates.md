# Tools Sidebar Updates

## Summary

The Tools Sidebar has been updated to display the actual number of tools available in each category.

## Changes Made

1.  **Dynamic Counts**: `ToolsSidebar.tsx` now imports `toolsData` and calculates the number of tools for each category group ("All", "Loan", "Growth", "Safety", "Tax").
2.  **Logic Consistency**: The category grouping logic matches `ToolsBrowser.tsx`:
    - **Loan**: "Loan", "Analysis"
    - **Growth**: "Growth", "Retirement", "Stock"
    - **Safety**: "Safety"
    - **Tax**: "Tax"
3.  **UI Update**: The badge counters in the sidebar now display these calculated values instead of hardcoded numbers.

## Verification

- Run `pnpm dev`.
- Navigate to `/tools`.
- Observe that the sidebar counts reflect the actual number of tools defined in `@/data/tools`.
