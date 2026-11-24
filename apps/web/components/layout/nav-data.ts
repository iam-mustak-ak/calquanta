// Server components only: importing this into a client component would ship the whole tool registry.
import { toolsData, type ToolDomain } from "@/data/tools";
import { categoryLinks, type NavCategory } from "./nav-links";

const DOMAIN_BY_SLUG: Record<string, ToolDomain> = {
    finance: "Personal Finance",
    health: "Health & Fitness",
    time: "Date & Time",
    tech: "Technology",
    science: "Science",
    education: "Education",
};

/** Categories with live counts from the tool registry (never hard-coded numbers). Server-only. */
export function getNavCategories(): NavCategory[] {
    return categoryLinks.map((category) => ({
        ...category,
        count: toolsData.filter((tool) => tool.domain === DOMAIN_BY_SLUG[category.slug]).length,
    }));
}

export const totalToolCount = toolsData.length;
