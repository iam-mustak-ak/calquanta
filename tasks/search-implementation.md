# Search Functionality Implementation

## Summary

The search bar on the landing page (Hero Section) is now fully functional. It captures user input and navigates to the `/tools` page with the search query.

## Changes

1.  **Updated `HeroSection.tsx`**:
    - Converted the component to a Client Component (`"use client"`).
    - Added `searchQuery` state to track user input.
    - Implemented `handleSearch` function to navigate to `/tools?q=searchQuery`.
    - Bound the input field to state and added event handlers for `onChange` and `onKeyDown` (Enter key).
    - Updated the "Find Tool" button to trigger the search.

## Verification

- Run `pnpm dev`.
- Go to the home page (`/`).
- Type a search term (e.g., "mortgage") into the hero search bar.
- Press Enter or click "Find Tool".
- Verify that you are redirected to `/tools?q=mortgage`.
- Verify that the Tools Browser correctly filters the list based on the search query.
