import Link from "next/link";
import { CalculatorCard } from "@/components/discovery/CalculatorCard";
import { ToolIntentGuide } from "@/components/tools/ToolIntentGuide";
import { getToolGuides } from "@/data/guides";
import { RELATED_TOOLS } from "@/data/related";
import { toolsData } from "@/data/tools";

interface RelatedToolsProps {
  currentPath: string;
}

/**
 * Bottom-of-page discovery for calculator pages (server component).
 * Order is unchanged: hand-picked next steps, then same-category tools, then others.
 */
export function RelatedTools({ currentPath }: RelatedToolsProps) {
  const currentTool = toolsData.find((t) => t.href === currentPath);
  const category = currentTool?.category;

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
    <section aria-labelledby="related-tools-title" className="border-t border-cq-border bg-cq-bg-subtle py-12 font-cq-sans sm:py-16">
      <div className="mx-auto w-full max-w-cq-lg px-(--cq-gutter)">
        <ToolIntentGuide path={currentPath} />

        {guides.length > 0 && (
          <div className="mb-12 rounded-cq-lg border border-cq-border bg-cq-bg p-5 sm:p-6">
            <h2 className="text-cq-h3 text-cq-text">Guides for this calculator</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/blog/${guide.slug}`} className="cq-text-action text-cq-body">
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="related-tools-title" className="text-cq-h2 text-cq-text">
            Related calculators
          </h2>
          <Link href="/tools" className="cq-text-action">
            Browse all calculators
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayTools.map((tool) => (
            <li key={tool.href}>
              <CalculatorCard tool={tool} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
