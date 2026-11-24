"use client";

import Link from "next/link";
import type { KeyboardEvent, RefObject } from "react";
import type { SearchEntry } from "./search-index";
import { EmptyState, LoadingState } from "./States";
import type { SearchStatus } from "./useCalculatorSearch";

/** Moves focus to the result at `position` (clamped). Used by the input's ArrowDown handler. */
export function focusResultAt(listRef: RefObject<HTMLUListElement | null>, position: number) {
    const links = listRef.current?.querySelectorAll<HTMLAnchorElement>("a[data-result]");
    if (!links || links.length === 0) return;
    links[Math.max(0, Math.min(position, links.length - 1))]?.focus();
}

/**
 * Result list shared by every calculator search box. Links point directly at the
 * existing calculator routes. Keyboard: ↑/↓ move between results (↑ on the first
 * returns to the input), Home/End jump; Enter follows the focused link natively.
 */
export function SearchResults({
    status,
    trimmed,
    results,
    allResultsHref,
    listRef,
    inputRef,
    onNavigate,
    listId,
}: {
    status: SearchStatus;
    trimmed: string;
    results: SearchEntry[];
    allResultsHref: string;
    listRef: RefObject<HTMLUListElement | null>;
    inputRef: RefObject<HTMLInputElement | null>;
    onNavigate?: () => void;
    listId?: string;
}) {
    const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
        const links = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>("a[data-result]") ?? []);
        const current = links.indexOf(document.activeElement as HTMLAnchorElement);
        if (current === -1) return;
        const keys: Record<string, () => void> = {
            ArrowDown: () => focusResultAt(listRef, current + 1),
            ArrowUp: () => (current === 0 ? inputRef.current?.focus() : focusResultAt(listRef, current - 1)),
            Home: () => focusResultAt(listRef, 0),
            End: () => focusResultAt(listRef, links.length - 1),
        };
        const action = keys[event.key];
        if (action) {
            event.preventDefault();
            action();
        }
    };

    if (status === "loading") return <LoadingState label="Loading calculators…" />;
    if (status === "error")
        return (
            <EmptyState
                title="Search is unavailable right now"
                description="You can still browse every calculator in the directory."
                action={
                    <Link href={allResultsHref} onClick={onNavigate} className="cq-focus rounded-cq-sm font-semibold text-cq-blue underline">
                        Open the calculator directory
                    </Link>
                }
            />
        );
    if (status === "ready" && results.length === 0)
        return (
            <EmptyState
                title={`No calculators match “${trimmed}”`}
                description="Try a shorter or more general term, such as “loan”, “date”, “percent” or “convert”."
                action={
                    <Link href="/tools" onClick={onNavigate} className="cq-focus rounded-cq-sm font-semibold text-cq-blue underline">
                        Browse all calculators
                    </Link>
                }
            />
        );
    if (status !== "ready") return null;

    return (
        <>
            <ul id={listId} ref={listRef} onKeyDown={onListKeyDown} className="flex flex-col p-2" aria-label="Matching calculators">
                {results.map((result) => (
                    <li key={result.href}>
                        <Link data-result href={result.href} onClick={onNavigate} className="cq-search-result">
                            <span className="flex flex-wrap items-center gap-2">
                                <span className="text-cq-body font-semibold text-cq-text">{result.title}</span>
                                <span className="rounded-cq-sm bg-cq-bg-muted px-2 py-0.5 text-cq-caption font-semibold text-cq-text">{result.category}</span>
                            </span>
                            <span className="line-clamp-2 text-cq-small text-cq-text-muted">{result.description}</span>
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="border-t border-cq-border px-5 py-3">
                <Link href={allResultsHref} onClick={onNavigate} className="cq-focus rounded-cq-sm text-cq-small font-semibold text-cq-blue underline-offset-4 hover:underline">
                    See all results in the calculator directory
                </Link>
            </div>
        </>
    );
}
