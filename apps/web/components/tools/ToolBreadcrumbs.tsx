import { generateBreadcrumbJsonLd } from "@/data/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { categoryLinks } from "@/components/layout/nav-links";
import { toolsData, type ToolDomain } from "@/data/tools";

const SECTOR_BY_DOMAIN: Record<ToolDomain, string> = {
  "Personal Finance": "finance",
  "Health & Fitness": "health",
  "Date & Time": "time",
  Technology: "tech",
  Science: "science",
  Education: "education",
};

export function ToolBreadcrumbs({
  path,
  title,
  stateName,
}: {
  path: string;
  title: string;
  stateName?: string;
}) {
  // Structured data lists canonical pages only (unchanged): Home › Calculators › [Mortgage Calculator ›] page.
  const items = [
    { name: "Home", url: "/" },
    { name: "Calculators", url: "/tools" },
    ...(stateName
      ? [{ name: "Mortgage Calculator", url: "/tools/mortgage-calculator" }]
      : []),
    { name: stateName ?? title, url: path },
  ];

  // The visible trail also shows the calculator's real category (its directory view).
  const toolHref = stateName ? "/tools/mortgage-calculator" : path;
  const domain = toolsData.find((tool) => tool.href === toolHref)?.domain;
  const category = domain ? categoryLinks.find((c) => c.slug === SECTOR_BY_DOMAIN[domain]) : undefined;
  const visible = items.map((item) => ({ name: item.name, href: item.url }));
  if (category) visible.splice(2, 0, { name: category.label, href: category.href });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbJsonLd(items)),
        }}
      />
      {/* id="calculator" is an existing in-page anchor target; keep it on the breadcrumb nav. */}
      <Breadcrumbs
        id="calculator"
        items={visible}
        className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) pt-6"
      />
    </>
  );
}
