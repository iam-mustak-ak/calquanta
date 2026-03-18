"use client";

import { ToolCard } from "@/components/tools/ToolCard";
import { toolsData } from "@/data/tools";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface RelatedToolsProps {
    currentPath: string;
}

export function RelatedTools({ currentPath }: RelatedToolsProps) {
    const currentTool = toolsData.find((t) => t.href === currentPath);
    const category = currentTool?.category;

    // Filter for same category first
    let related = toolsData.filter(
        (t) => t.category === category && t.href !== currentPath,
    );

    // If we don't have enough (e.g. at least 3), fill with others
    if (related.length < 3) {
        const others = toolsData.filter(
            (t) => t.category !== category && t.href !== currentPath,
        );
        related = [...related, ...others];
    }

    // Take top 3
    const displayTools = related.slice(0, 3);

    if (displayTools.length === 0) return null;

    return (
        <section className="py-12 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Related Tools
                    </h2>
                    <Link
                        href="/tools"
                        className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand/80 transition-colors"
                    >
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {displayTools.map((tool, idx) => (
                        <ToolCard
                            key={idx}
                            title={tool.title}
                            description={tool.description}
                            icon={tool.icon}
                            category={tool.category}
                            href={tool.href}
                            rating={tool.rating}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
