import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { generateBreadcrumbJsonLd, getArticleDates } from "@/data/seo";
import {
    formatArticleDate,
    getArticleSources,
    getArticleTools,
    getPost,
    getRelatedArticles,
    getTopic,
    readMinutes,
} from "@/data/blog";

export interface TocItem {
    id: string;
    label: string;
}

const SITE = "https://www.calquanta.com";

/**
 * Shared article template (Phase 5): breadcrumbs, H1, intro and dates from the article's own data,
 * an optional table of contents, the article body, calculators covered, sources, next steps and
 * related articles. Emits BlogPosting and BreadcrumbList structured data from data/posts.ts.
 */
export function ArticleLayout({
    slug,
    title,
    intro,
    toc = [],
    children,
}: {
    slug: string;
    /** Visible H1. Defaults to the post title; bespoke articles pass their existing headline unchanged. */
    title?: ReactNode;
    intro?: ReactNode;
    toc?: TocItem[];
    children: ReactNode;
}) {
    const post = getPost(slug);
    const topic = getTopic(slug);
    const tools = getArticleTools(slug);
    const sources = getArticleSources(slug);
    const related = getRelatedArticles(slug);
    const url = `${SITE}/blog/${slug}`;
    const showToc = toc.length >= 4;

    const schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        author: { "@type": "Organization", name: post.author, url: `${SITE}/about` },
        publisher: { "@id": `${SITE}/#organization` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: `${SITE}/og-image.png`,
        inLanguage: "en-US",
        ...(topic ? { articleSection: topic.label } : {}),
        ...getArticleDates(slug),
    };
    const crumbs = [
        { name: "Home", url: "/" },
        { name: "Blog", url: "/blog" },
        ...(topic ? [{ name: topic.label, url: `/blog?topic=${topic.slug}` }] : []),
        { name: post.title, url: `/blog/${slug}` },
    ];

    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbJsonLd(crumbs)) }} />
            <Header />
            <main className="flex-1">
                <article className="cq-article-page">
                    <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.url }))} />
                    <header className="cq-article-header">
                        {topic && (
                            <p className="cq-eyebrow-link">
                                <Link href={`/blog?topic=${topic.slug}`}>{topic.label}</Link>
                            </p>
                        )}
                        <h1 className="cq-article-h1">{title ?? post.title}</h1>
                        <p className="cq-article-lead">{intro ?? post.description}</p>
                        <p className="cq-article-meta">
                            <span>By {post.author}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                                Published <time dateTime={post.date}>{formatArticleDate(post.date)}</time>
                            </span>
                            {post.updatedAt && post.updatedAt !== post.date && (
                                <>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                        Updated <time dateTime={post.updatedAt}>{formatArticleDate(post.updatedAt)}</time>
                                    </span>
                                </>
                            )}
                            <span aria-hidden="true">·</span>
                            <span>{readMinutes(post)} read</span>
                        </p>
                    </header>

                    <div className={showToc ? "cq-article-grid" : "cq-article-grid cq-article-grid-single"}>
                        {showToc && (
                            <nav aria-label="On this page" className="cq-toc">
                                <p className="cq-toc-title">On this page</p>
                                <ol>
                                    {toc.map((item) => (
                                        <li key={item.id}>
                                            <a href={`#${item.id}`}>{item.label}</a>
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        )}
                        <div className="min-w-0">
                            {tools[0] && (
                                <aside aria-label="Calculator for this guide" className="cq-article-cta">
                                    <p>
                                        <span className="font-semibold text-cq-text">Run the numbers as you read:</span> {tools[0].description}
                                    </p>
                                    <Link href={tools[0].href} className="cq-tool-action-primary shrink-0">
                                        Open the {tools[0].title}
                                    </Link>
                                </aside>
                            )}
                            <div className="cq-article">{children}</div>

                            <footer className="cq-article-footer">
                                {tools.length > 0 && (
                                    <section aria-labelledby="article-tools">
                                        <h2 id="article-tools" className="cq-article-footer-title">
                                            Calculators used in this guide
                                        </h2>
                                        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            {tools.map((tool) => (
                                                <li key={tool.href} className="cq-calc-card">
                                                    <Link href={tool.href} className="cq-stretched-link font-semibold text-cq-text outline-none hover:text-cq-blue">
                                                        {tool.title}
                                                    </Link>
                                                    <p className="mt-1 line-clamp-2 text-cq-small text-cq-text-muted">{tool.description}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                                {sources.length > 0 && (
                                    <section aria-labelledby="article-sources">
                                        <h2 id="article-sources" className="cq-article-footer-title">
                                            Primary sources
                                        </h2>
                                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-cq-small">
                                            {sources.map((source) => (
                                                <li key={source.url}>
                                                    <a className="cq-text-action" href={source.url} rel="noopener">
                                                        {source.name}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                                <section aria-labelledby="article-next" className="cq-callout">
                                    <h2 id="article-next" className="cq-article-footer-title">
                                        Next steps
                                    </h2>
                                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-cq-small text-cq-text-muted">
                                        {tools[0] && (
                                            <li>
                                                Try your own figures in the{" "}
                                                <Link className="cq-text-action" href={tools[0].href}>
                                                    {tools[0].title}
                                                </Link>
                                                , then compare the result with a quote or statement from your provider.
                                            </li>
                                        )}
                                        {topic && (
                                            <li>
                                                Read more{" "}
                                                <Link className="cq-text-action" href={`/blog?topic=${topic.slug}`}>
                                                    {topic.label} guides
                                                </Link>
                                                .
                                            </li>
                                        )}
                                        <li>
                                            See{" "}
                                            <Link className="cq-text-action" href="/about#methodology">
                                                how CalQuanta calculators work
                                            </Link>{" "}
                                            and the{" "}
                                            <Link className="cq-text-action" href="/editorial-policy">
                                                editorial policy
                                            </Link>{" "}
                                            behind these guides.
                                        </li>
                                    </ul>
                                </section>
                            </footer>
                        </div>
                    </div>
                </article>

                {related.length > 0 && (
                    <section aria-labelledby="related-articles" className="border-t border-cq-border bg-cq-bg-subtle">
                        <div className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) py-12">
                            <h2 id="related-articles" className="cq-section-title">
                                Related articles
                            </h2>
                            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                                {related.map((item) => (
                                    <ArticleCard key={item.slug} post={item} />
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
}
