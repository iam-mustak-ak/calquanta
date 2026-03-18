"use client";

import localforage from "localforage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface BookmarksContextType {
    bookmarks: string[];
    toggleBookmark: (href: string) => void;
    isBookmarked: (href: string) => boolean;
}

const BookmarksContext = createContext<BookmarksContextType | undefined>(
    undefined,
);

export function BookmarksProvider({ children }: { children: React.ReactNode }) {
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        localforage
            .getItem<string[]>("calquanta-bookmarks")
            .then((stored) => {
                if (stored) {
                    setBookmarks(stored);
                }
                setMounted(true);
            })
            .catch(() => {
                setMounted(true);
            });
    }, []);

    const toggleBookmark = (href: string) => {
        setBookmarks((prev) => {
            const next = prev.includes(href)
                ? prev.filter((b) => b !== href)
                : [...prev, href];
            localforage.setItem("calquanta-bookmarks", next);
            return next;
        });
    };

    const isBookmarked = (href: string) => bookmarks.includes(href);

    // Don't render with potentially stale empty bookmarks array causing hydration mismatch
    if (!mounted) {
        return (
            <BookmarksContext.Provider
                value={{ bookmarks: [], toggleBookmark, isBookmarked }}
            >
                {children}
            </BookmarksContext.Provider>
        );
    }

    return (
        <BookmarksContext.Provider
            value={{ bookmarks, toggleBookmark, isBookmarked }}
        >
            {children}
        </BookmarksContext.Provider>
    );
}

export function useBookmarks() {
    const context = useContext(BookmarksContext);
    if (context === undefined) {
        throw new Error("useBookmarks must be used within a BookmarksProvider");
    }
    return context;
}
