"use client";

import { useEffect, useState } from "react";
import type { SearchEntry } from "./search-index";

type SearchModule = typeof import("./search-index");
export type SearchStatus = "idle" | "loading" | "ready" | "error";

/**
 * Shared calculator search state for the header dialog and the homepage hero.
 * The index (tool registry + search-intent keywords) is code-split and only
 * fetched once `active` becomes true (dialog opened / hero input focused).
 */
export function useCalculatorSearch(active: boolean, limit = 8) {
    const [query, setQuery] = useState("");
    const [index, setIndex] = useState<SearchModule | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!active || index || failed) return;
        let cancelled = false;
        import("./search-index")
            .then((mod) => !cancelled && setIndex(mod))
            .catch(() => !cancelled && setFailed(true));
        return () => {
            cancelled = true;
        };
    }, [active, index, failed]);

    const trimmed = query.trim();
    const results: SearchEntry[] = index && trimmed ? index.searchTools(trimmed, limit) : [];
    const status: SearchStatus = failed ? "error" : !trimmed ? "idle" : index ? "ready" : "loading";
    const allResultsHref = trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : "/tools";
    const statusText =
        status === "ready" ? `${results.length === 0 ? "No" : results.length} calculator${results.length === 1 ? "" : "s"} found` : "";

    return { query, setQuery, trimmed, results, status, allResultsHref, statusText };
}
