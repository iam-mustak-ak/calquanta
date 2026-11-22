import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { ArticleDetails } from "./ArticleDetails";
import { blogPosts } from "@/data/posts";
import { generateBreadcrumbJsonLd, getArticleDates } from "@/data/seo";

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
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const post = getPost(slug);
  const url = `https://www.calquanta.com/blog/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@id": "https://www.calquanta.com/#organization" },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: "https://www.calquanta.com/og-image.png",
    ...getArticleDates(slug),
  };
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Guides", url: "/blog" },
    { name: post.title, url: `/blog/${slug}` },
  ];
  return (
    <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbJsonLd(crumbs)),
        }}
      />
      <Header />
      <main className="flex-1">
        <article className="max-w-4xl mx-auto px-6 py-12 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm mb-8 text-slate-500">
            <Link href="/">Home</Link> / <Link href="/blog">Guides</Link> /{" "}
            <span aria-current="page">{post.title}</span>
          </nav>
          <header className="mb-10 space-y-5">
            <p className="text-brand font-semibold">
              {post.category} · {post.readTime}
            </p>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
              {post.title}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {post.description}
            </p>
          </header>
          <div className="space-y-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:my-4 [&_p]:my-4 [&_p]:leading-8 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2 [&_li]:leading-7 [&_a]:text-brand [&_a]:underline [&_code]:font-mono [&_code]:text-sm">
            {children}
          </div>
          <ArticleDetails slug={slug} />
        </article>
      </main>
      <Footer />
    </div>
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
    <div className="overflow-x-auto my-6">
      <table className="w-full text-left text-sm">
        <caption className="text-left font-semibold mb-3">{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th className="py-3 px-3 border-b" scope="col" key={header}>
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
                    className="py-3 px-3 border-b font-normal"
                    scope="row"
                    key={column}
                  >
                    {cell}
                  </th>
                ) : (
                  <td className="py-3 px-3 border-b" key={column}>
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
    <aside className="rounded-2xl border border-brand/20 bg-brand/5 p-6 my-8">
      <p>{children}</p>
      <Link className="inline-block mt-2 font-semibold" href={href}>
        {label} →
      </Link>
    </aside>
  );
}
