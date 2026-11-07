import { blogPosts } from "@/data/posts";
import { toolGuideSlugs } from "@/data/guides";
import { toolsData } from "@/data/tools";
import Link from "next/link";

export function ArticleDetails({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return null;
  const relatedTools = toolsData.filter((tool) =>
    toolGuideSlugs[tool.href.split("/")[2] ?? ""]?.includes(slug),
  );
  const sources = slug.includes("401k")
    ? [
        {
          name: "IRS: 2026 retirement contribution limits",
          url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500",
        },
      ]
    : slug.includes("roth-ira")
      ? [
          {
            name: "IRS: 2026 IRA limits and income ranges",
            url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500",
          },
        ]
      : slug.includes("estate-tax")
        ? [
            {
              name: "IRS: estate and gift tax updates",
              url: "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax",
            },
          ]
        : slug.includes("salary")
          ? [
              {
                name: "IRS: 2026 tax guidance",
                url: "https://www.irs.gov/publications/p505",
              },
              {
                name: "SSA: wage bases by year",
                url: "https://www.ssa.gov/oact/cola/cbb.html",
              },
            ]
          : slug.includes("inflation")
            ? [
                {
                  name: "BLS: CPI-U annual averages",
                  url: "https://www.bls.gov/regions/northeast/data/consumerpriceindex_us_table.htm",
                },
              ]
            : slug.includes("mortgage")
              ? [
                  {
                    name: "CFPB: understanding a Loan Estimate",
                    url: "https://www.consumerfinance.gov/owning-a-home/loan-estimate/",
                  },
                ]
              : [];
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4 text-sm">
      <p>
        By {post.author}. Published{" "}
        <time dateTime={post.date}>{post.date}</time>.
        {post.updatedAt && (
          <>
            {" "}
            Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time>.
          </>
        )}
      </p>
      {relatedTools.length > 0 && (
        <nav aria-label="Calculators covered in this guide">
          <p className="font-semibold mb-2">Try the calculations yourself</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {relatedTools.map((tool) => (
              <li key={tool.href}>
                <Link className="text-brand underline" href={tool.href}>
                  {tool.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {sources.length > 0 && (
        <div>
          <p className="font-semibold mb-2">Primary sources</p>
          <ul className="space-y-2">
            {sources.map((source) => (
              <li key={source.url}>
                <a className="text-brand underline" href={source.url}>
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link
        href="/about#methodology"
        className="inline-block text-brand underline"
      >
        About our calculators and sources
      </Link>
    </footer>
  );
}
