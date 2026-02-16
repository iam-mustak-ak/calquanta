# Print Button Implementation

## Summary

Added a reusable `PrintButton` component and integrated it into the Mortgage Calculator. This button triggers the browser's print dialog and is designed to be used across other tools in the application.

## Changes

1.  **New Component**: Created `apps/web/components/tools/PrintButton.tsx`.
    - Triggers `window.print()` on click.
    - Includes styling consistent with secondary actions.
    - Specifically hidden during printing (`print:hidden`) to avoid appearing on the printed page.
2.  **Mortgage Calculator Integration**:
    - Added the "Print" button alongside "Download PDF" and "Export CSV".
    - Updated the action buttons container to be hidden during printing (`print:hidden`).
    - Updated the "Back to Tools" link to be hidden during printing.
    - Updated `apps/web/app/tools/mortgage-calculator/page.tsx` to hide the global `Header` and `Footer` when printing.

## Usage

To use the Print Button in other tools:

```tsx
import { PrintButton } from "@/components/tools/PrintButton";

// ... inside your component
<PrintButton text="Print this Tool" className="w-full" />;
```

## Verification

- Run `pnpm dev`.
- Go to Mortgage Calculator.
- Click the "Print" button.
- Verify that the print dialog opens.
- Verify that the preview shows only the main content (no header, footer, back link, or buttons).
