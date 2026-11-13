"use client";

import { BookmarksProvider } from "@/context/BookmarksContext";
import * as React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <BookmarksProvider>{children}</BookmarksProvider>
    );
}
