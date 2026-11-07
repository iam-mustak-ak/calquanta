import { generateBreadcrumbJsonLd } from "@/data/seo";
import Link from "next/link";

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
      <nav
        id="calculator"
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 pt-6 text-sm text-slate-500 print:hidden"
      >
        <ol className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <li key={item.url} className="flex gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === items.length - 1 ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link className="hover:text-brand underline" href={item.url}>
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
