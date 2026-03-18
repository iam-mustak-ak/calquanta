"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import * as React from "react";
import { BookmarksProvider } from "@/context/BookmarksContext";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
            enableColorScheme
        >
            <BookmarksProvider>
                {children}
            </BookmarksProvider>
        </NextThemesProvider>
    );
}
