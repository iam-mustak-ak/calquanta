"use client";

import { ToolCard } from "@/components/tools/ToolCard";
import { toolsData } from "@/data/tools";
import { getToolGuides } from "@/data/guides";
import { RELATED_TOOLS } from "@/data/related";
import { ToolIntentGuide } from "@/components/tools/ToolIntentGuide";
import { ArrowRight } from "@/components/content-icons";
import Link from "next/link";

interface RelatedToolsProps {
  currentPath: string;
}

export function RelatedTools({ currentPath }: RelatedToolsProps) {
  const currentTool = toolsData.find((t) => t.href === currentPath);
  const category = currentTool?.category;

  // Hand-picked next steps first, then same-category tools, then anything else.
  const curated = (RELATED_TOOLS[currentPath] ?? [])
    .map((href) => toolsData.find((t) => t.href === href))
    .filter((t): t is (typeof toolsData)[number] => Boolean(t));
  const sameCategory = toolsData.filter((t) => t.category === category);
  const others = toolsData.filter((t) => t.category !== category);
  const seen = new Set<string>([currentPath]);
  const displayTools = [...curated, ...sameCategory, ...others]
    .filter((t) => (seen.has(t.href) ? false : (seen.add(t.href), true)))
    .slice(0, 6);
  const guides = getToolGuides(currentPath);

  if (displayTools.length === 0) return null;

  return (
    <section className="py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <ToolIntentGuide path={currentPath} />
        <div className="flex items-center justify-between mb-8">
          <h2 className="cq-heading">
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
          {displayTools.map((tool) => (
            <ToolCard
              key={tool.href}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              category={tool.category}
              href={tool.href}
              rating={tool.rating}
            />
          ))}
        </div>
        {guides.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold mb-4">
              How to use this calculator
            </h2>
            <ul className="space-y-3">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/blog/${guide.slug}`}
                    className="text-brand underline underline-offset-4"
                  >
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
