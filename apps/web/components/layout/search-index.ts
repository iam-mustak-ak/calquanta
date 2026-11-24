// Calculator search index. Loaded with a dynamic import() only when the search dialog
// opens, so the tool registry never ships with the header on initial page load.
import { getToolSearchIntent } from "@/data/search-intent";
import { toolsData, type ToolDomain } from "@/data/tools";

export interface SearchEntry {
    title: string;
    href: string;
    description: string;
    category: string;
    /** Lower-cased haystacks used for matching. */
    titleKey: string;
    keywordKey: string;
    descriptionKey: string;
}

const CATEGORY_LABEL: Record<ToolDomain, string> = {
    "Personal Finance": "Finance",
    "Health & Fitness": "Health & Fitness",
    "Date & Time": "Date & Time",
    Technology: "Technology",
    Science: "Science",
    Education: "Education & Math",
};

export const searchIndex: SearchEntry[] = toolsData.map((tool) => {
    const intent = getToolSearchIntent(tool.href);
    const keywords = intent ? [intent.primaryKeyword, ...intent.secondaryKeywords, intent.heading].join(" ") : "";
    return {
        title: tool.title,
        href: tool.href,
        description: tool.description,
        category: CATEGORY_LABEL[tool.domain],
        titleKey: tool.title.toLowerCase(),
        keywordKey: `${keywords} ${tool.category} ${tool.domain}`.toLowerCase(),
        descriptionKey: tool.description.toLowerCase(),
    };
});

/**
 * Ranks calculators for a query. Every word must appear somewhere; title matches
 * outrank keyword matches, which outrank description matches.
 */
export function searchTools(query: string, limit = 8): SearchEntry[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/).filter(Boolean);
    const scored: { entry: SearchEntry; score: number }[] = [];
    for (const entry of searchIndex) {
        let score = 0;
        let matchedAll = true;
        for (const word of words) {
            if (entry.titleKey.includes(word)) score += entry.titleKey.split(/\W+/).some((w) => w.startsWith(word)) ? 12 : 8;
            else if (entry.keywordKey.includes(word)) score += 4;
            else if (entry.descriptionKey.includes(word)) score += 1;
            else {
                matchedAll = false;
                break;
            }
        }
        if (!matchedAll) continue;
        if (entry.titleKey.startsWith(q)) score += 20;
        else if (entry.titleKey.includes(q)) score += 10;
        scored.push({ entry, score });
    }
    return scored
        .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
        .slice(0, limit)
        .map((s) => s.entry);
}
