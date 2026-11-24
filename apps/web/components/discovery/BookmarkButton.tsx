"use client";

import { Star } from "@/components/content-icons";
import { useBookmarks } from "@/context/BookmarksContext";

/**
 * Bookmark toggle for calculator cards. A real <button> that sits beside the
 * card's link (never nested inside it), with its state exposed via aria-pressed.
 * Uses the existing BookmarksContext, so saved tools appear on /bookmarks.
 */
export function BookmarkButton({ href, title }: { href: string; title: string }) {
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const active = isBookmarked(href);
    return (
        <button
            type="button"
            aria-pressed={active}
            aria-label={`Bookmark ${title}`}
            title={active ? "Remove bookmark" : "Bookmark this calculator"}
            onClick={() => toggleBookmark(href)}
            className={`cq-focus relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-cq-md transition-colors hover:bg-cq-bg-subtle ${
                active ? "text-cq-warning" : "text-cq-text-muted hover:text-cq-text"
            }`}
        >
            <Star className={`size-5 ${active ? "fill-current" : ""}`} />
        </button>
    );
}
