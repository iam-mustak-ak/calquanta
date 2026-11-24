import { generateBreadcrumbJsonLd } from "@/data/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function ToolBreadcrumbs({
  path,
  title,
  stateName,
}: {
  path: string;
  title: string;
  stateName?: string;
}) {
  const items = [
    { name: "Home", url: "/" },
    { name: "Calculators", url: "/tools" },
    ...(stateName
      ? [{ name: "Mortgage Calculator", url: "/tools/mortgage-calculator" }]
      : []),
    { name: stateName ?? title, url: path },
  ];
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
        items={items.map((item) => ({ name: item.name, href: item.url }))}
        className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) pt-6"
      />
    </>
  );
}
