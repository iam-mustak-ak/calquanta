"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { focusResultAt, SearchResults } from "@/components/layout/SearchResults";
import { useCalculatorSearch } from "@/components/layout/useCalculatorSearch";

/**
 * Homepage calculator search. Uses the same index, ranking and result list as the
 * header search dialog. Without JavaScript it is a plain GET form to the directory
 * (`/tools?q=…`), which already filters on the server.
 */
export function HeroSearch() {
    const router = useRouter();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const [active, setActive] = useState(false);
    const [open, setOpen] = useState(false);
    const { query, setQuery, trimmed, results, status, allResultsHref, statusText } = useCalculatorSearch(active, 6);
    const inputId = useId();
    const hintId = useId();
    const resultsId = useId();
    const showResults = open && trimmed.length > 0;

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: PointerEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [open]);

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown" && showResults) {
            event.preventDefault();
            focusResultAt(listRef, 0);
        } else if (event.key === "Escape" && showResults) {
            event.preventDefault();
            setOpen(false);
        }
    };

    return (
        <div
            ref={wrapperRef}
            className="relative w-full"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
            }}
            onKeyDown={(event) => {
                // Escape from inside the results returns to the input and closes the list.
                if (event.key === "Escape" && event.target !== inputRef.current) {
                    // Focus first (its onFocus opens the list), then close: the last update wins.
                    inputRef.current?.focus();
                    setOpen(false);
                }
            }}
        >
            <form
                role="search"
                action="/tools"
                method="get"
                onSubmit={(event) => {
                    event.preventDefault();
                    if (!trimmed) {
                        inputRef.current?.focus();
                        return;
                    }
                    setOpen(false);
                    router.push(status === "ready" && results[0] ? results[0].href : allResultsHref);
                }}
                className="flex w-full items-center gap-2 rounded-cq-lg border border-cq-border-strong bg-cq-bg p-1.5 shadow-cq-sm focus-within:border-cq-blue focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cq-blue"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-2.5 size-5 shrink-0 text-cq-text-muted">
                    <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                    <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
                <label htmlFor={inputId} className="sr-only">
                    Search calculators
                </label>
                <input
                    ref={inputRef}
                    id={inputId}
                    name="q"
                    type="search"
                    autoComplete="off"
                    spellCheck={false}
                    enterKeyHint="search"
                    placeholder="Search, e.g. mortgage or BMI"
                    aria-describedby={hintId}
                    aria-controls={showResults ? resultsId : undefined}
                    value={query}
                    onFocus={() => {
                        setActive(true);
                        setOpen(true);
                    }}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setOpen(true);
                    }}
                    onKeyDown={onKeyDown}
                    className="h-12 min-w-0 flex-1 bg-transparent text-cq-input text-cq-text outline-none placeholder:text-cq-text-muted [&::-webkit-search-cancel-button]:hidden"
                />
                <button type="submit" className="cq-focus h-12 shrink-0 rounded-cq-md bg-cq-blue px-4 text-cq-button text-cq-on-accent hover:bg-cq-blue-hover sm:px-6">
                    Search
                </button>
            </form>
            <p id={hintId} className="sr-only">
                Results appear as you type. Press Enter for the top result, or the down arrow to move through results.
            </p>
            <p role="status" className="sr-only">
                {showResults ? statusText : ""}
            </p>
            {showResults && (
                <div
                    id={resultsId}
                    className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 max-h-[min(28rem,60vh)] overflow-y-auto overscroll-contain rounded-cq-lg border border-cq-border bg-cq-bg text-left shadow-cq-md"
                >
                    <SearchResults
                        status={status}
                        trimmed={trimmed}
                        results={results}
                        allResultsHref={allResultsHref}
                        listRef={listRef}
                        inputRef={inputRef}
                        onNavigate={() => setOpen(false)}
                    />
                </div>
            )}
        </div>
    );
}
