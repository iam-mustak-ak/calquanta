"use client";

import { BookmarksProvider } from "@/context/BookmarksContext";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import * as React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
            enableColorScheme
        >
            {/* bookmark */}
            <BookmarksProvider>{children}</BookmarksProvider>
        </NextThemesProvider>
    );
}
