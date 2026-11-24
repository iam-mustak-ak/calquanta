import Link from "next/link";
import type { Tool, ToolDomain } from "@/data/tools";
import { BookmarkButton } from "./BookmarkButton";

const DOMAIN_LABEL: Record<ToolDomain, string> = {
    "Personal Finance": "Finance",
    "Health & Fitness": "Health & Fitness",
    "Date & Time": "Date & Time",
    Technology: "Technology",
    Science: "Science",
    Education: "Education & Math",
};

/**
 * Calculator card used in discovery sections. The title link is stretched over the
 * whole card (one crawlable, descriptive anchor per card); the bookmark button
 * sits above it so both remain separately clickable and focusable.
 */
export function CalculatorCard({ tool, headingLevel = "h3" }: { tool: Tool; headingLevel?: "h2" | "h3" }) {
    const Icon = tool.icon;
    const Heading = headingLevel;
    return (
        <article className="cq-calc-card group">
            <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-cq-md bg-cq-blue-subtle text-cq-blue">
                    <Icon className="size-5" aria-hidden="true" />
                </span>
                <BookmarkButton href={tool.href} title={tool.title} />
            </div>
            <Heading className="mt-4 text-cq-h3 text-cq-text">
                <Link href={tool.href} className="cq-stretched-link outline-none">
                    {tool.title}
                </Link>
            </Heading>
            <p className="mt-2 line-clamp-3 text-cq-small text-cq-text-muted">{tool.description}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="rounded-cq-sm bg-cq-bg-muted px-2 py-0.5 text-cq-caption font-semibold text-cq-text">{DOMAIN_LABEL[tool.domain]}</span>
                <span aria-hidden="true" className="text-cq-small font-semibold text-cq-blue group-hover:underline">
                    Open calculator →
                </span>
            </div>
        </article>
    );
}
