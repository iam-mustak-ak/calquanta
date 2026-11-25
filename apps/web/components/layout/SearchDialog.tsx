"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, type KeyboardEvent } from "react";

import { cx } from "./cx";
import type { NavCategory } from "./nav-links";
import { focusResultAt, SearchResults } from "./SearchResults";
import { useCalculatorSearch } from "./useCalculatorSearch";

/**
 * Calculator search in a native modal <dialog>: the browser provides the focus trap,
 * Escape to close, an inert background and focus return to the trigger.
 * The index is code-split and fetched the first time the dialog opens.
 */
export function SearchDialog({
    open,
    onClose,
    categories,
}: {
    open: boolean;
    onClose: () => void;
    categories: NavCategory[];
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const router = useRouter();
    const { query, setQuery, trimmed, results, status, allResultsHref, statusText } = useCalculatorSearch(open);
    const titleId = useId();
    const hintId = useId();

    // Open/close the native dialog from React state, and lock page scroll while open.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            document.documentElement.style.overflow = "hidden";
            inputRef.current?.focus();
            inputRef.current?.select();
        } else if (!open && dialog.open) {
            dialog.close();
        }
        if (!open) document.documentElement.style.overflow = "";
    }, [open]);

    useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

    const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            focusResultAt(listRef, 0);
        }
    };

    const go = (href: string) => {
        onClose();
        router.push(href);
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClose={onClose}
            // A click on the backdrop lands on the <dialog> element itself.
            onClick={(event) => event.target === dialogRef.current && onClose()}
            className={cx(
                "m-auto mt-[8vh] max-h-[80dvh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-cq-lg border border-cq-border bg-cq-bg p-0 font-cq-sans text-cq-text shadow-cq-md",
                "backdrop:bg-cq-navy/45",
            )}
        >
            {/* Contents render only while open (interactive-only; keeps every page's HTML small). */}
            {open && (
            <div className="flex max-h-[80dvh] flex-col">
                <p id={titleId} className="sr-only">
                    Search calculators
                </p>
                <form
                    role="search"
                    action="/tools"
                    method="get"
                    onSubmit={(event) => {
                        event.preventDefault();
                        go(results[0]?.href ?? allResultsHref);
                    }}
                    className="flex items-center gap-2 border-b border-cq-border px-4"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 text-cq-text-muted">
                        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                        <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                    <label htmlFor={`${titleId}-input`} className="sr-only">
                        Search calculators
                    </label>
                    <input
                        ref={inputRef}
                        id={`${titleId}-input`}
                        name="q"
                        type="search"
                        autoComplete="off"
                        spellCheck={false}
                        enterKeyHint="go"
                        placeholder="Search calculators, e.g. mortgage, BMI, subnet"
                        aria-describedby={hintId}
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        onKeyDown={onInputKeyDown}
                        className="h-14 min-w-0 flex-1 bg-transparent text-cq-input text-cq-text outline-none placeholder:text-cq-text-muted [&::-webkit-search-cancel-button]:hidden"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-cq-sm border border-cq-border px-2 py-1 text-cq-caption font-semibold text-cq-text-muted outline-none hover:text-cq-text focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-cq-blue"
                    >
                        Esc<span className="sr-only"> (close search)</span>
                    </button>
                </form>
                <p id={hintId} className="sr-only">
                    Results update as you type. Press Enter to open the top result, or the down arrow to move through results.
                </p>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                    <p role="status" className="sr-only">
                        {statusText}
                    </p>

                    {!trimmed && (
                        <nav aria-label="Calculator categories" className="p-2">
                            <p className="px-3 pb-1 pt-2 text-cq-caption font-semibold uppercase tracking-[0.08em] text-cq-text-muted">Browse by category</p>
                            <ul className="grid gap-1 sm:grid-cols-2">
                                {categories.map((category) => (
                                    <li key={category.slug}>
                                        <Link
                                            href={category.href}
                                            onClick={onClose}
                                            className="flex flex-col rounded-cq-md px-3 py-2.5 outline-none hover:bg-cq-bg-subtle focus-visible:bg-cq-blue-subtle focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-cq-blue"
                                        >
                                            <span className="text-cq-small font-semibold">{category.label}</span>
                                            <span className="text-cq-caption text-cq-text-muted">{category.description}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    <SearchResults
                        status={status}
                        trimmed={trimmed}
                        results={results}
                        allResultsHref={allResultsHref}
                        listRef={listRef}
                        inputRef={inputRef}
                        onNavigate={onClose}
                    />
                </div>
            </div>
            )}
        </dialog>
    );
}
