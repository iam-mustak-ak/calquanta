import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArticleLayout, type TocItem } from "@/components/blog/ArticleLayout";
import { blogPosts } from "@/data/posts";

function getPost(slug: string) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing guide metadata: ${slug}`);
  return post;
}

export function getGuideMetadata(slug: string): Metadata {
  const post = getPost(slug);
  const url = `https://www.calquanta.com/blog/${slug}`;
  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${post.title} | CalQuanta`,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      images: [
        {
          url: "https://www.calquanta.com/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["https://www.calquanta.com/og-image.png"],
    },
  };
}

export function GuideArticle({
  slug,
  toc,
  children,
}: {
  slug: string;
  toc?: TocItem[];
  children: ReactNode;
}) {
  getPost(slug);
  return (
    <ArticleLayout slug={slug} toc={toc}>
      {children}
    </ArticleLayout>
  );
}

export function GuideTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: (string | number)[][];
}) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th scope="col" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) =>
                column === 0 ? (
                  <th
                    className="font-normal"
                    scope="row"
                    key={column}
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={column}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CalculatorCallout({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <aside className="cq-callout-accent my-8">
      <p className="mt-0!">{children}</p>
      <Link className="cq-tool-action-primary mt-3" href={href}>
        {label}
      </Link>
    </aside>
  );
}
