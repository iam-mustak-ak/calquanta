import { SOCIAL_IMAGE } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { blogPosts } from "@/data/posts";
import {
    blogTopics,
    featuredArticleSlug,
    formatArticleDate,
    getPostsByTopic,
    getTopic,
    readMinutes,
    type BlogTopicSlug,
} from "@/data/blog";
import { Metadata } from "next";
import Link from "next/link";
import { categoryLinks } from "@/components/layout/nav-links";

function TopicCalculatorLinks({ categories }: { categories: readonly string[] }) {
    const links = categoryLinks.filter((category) => categories.includes(category.slug));
    return (
        <p className="mt-2 text-cq-small text-cq-text-muted">
            Related calculators:{" "}
            {links.map((category, index) => (
                <span key={category.slug}>
                    {index > 0 && ", "}
                    <Link className="cq-text-action" href={category.href}>
                        {category.label}
                    </Link>
                </span>
            ))}
        </p>
    );
}

// Internal search results (?q=) are noindex, follow: they repeat listings already indexed at the canonical URL.
// Topic views stay indexable and canonicalise to /blog.
export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
    const { q } = await searchParams;
    return typeof q === "string" && q.trim() ? { ...baseMetadata, robots: { index: false, follow: true } } : baseMetadata;
}

const baseMetadata: Metadata = {
    title: "Calculator Guides: Finance, Health & Everyday Math",
    description:
        "Practical calculator guides, worked examples, and explanations for finance, health, date calculations, and everyday tools.",
    alternates: {
        canonical: "/blog",
    },
    openGraph: {
        images: [SOCIAL_IMAGE],
        title: "CalQuanta Calculator Guides and Worked Examples",
        description:
            "Practical calculation examples for finance, internet speeds, developer tools, health, and everyday math.",
        url: "https://www.calquanta.com/blog",
        type: "website",
    },
};

const SITE = "https://www.calquanta.com";

function matches(post: (typeof blogPosts)[number], query: string) {
    const haystack = `${post.title} ${post.description} ${getTopic(post.slug)?.label ?? ""}`.toLowerCase();
    return query
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .every((word) => haystack.includes(word));
}

export default async function BlogIndex({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const params = await searchParams;
    const query = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
    const topicParam = typeof params.topic === "string" ? params.topic : "";
    const activeTopic = blogTopics.find((topic) => topic.slug === topicParam);
    const filtering = Boolean(query || activeTopic);

    const featured = blogPosts.find((post) => post.slug === featuredArticleSlug);
    const results = filtering
        ? (activeTopic ? getPostsByTopic(activeTopic.slug as BlogTopicSlug) : [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))).filter(
              (post) => !query || matches(post, query),
          )
        : [];
    const ungrouped = getPostsByTopic(undefined);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "CalQuanta calculator guides",
        url: `${SITE}/blog`,
        mainEntity: {
            "@type": "ItemList",
            itemListElement: blogPosts.map((post, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE}/blog/${post.slug}`,
                name: post.title,
            })),
        },
    };

    const topicHref = (slug?: string) => {
        const search = new URLSearchParams();
        if (slug) search.set("topic", slug);
        if (query) search.set("q", query);
        const qs = search.toString();
        return qs ? `/blog?${qs}` : "/blog";
    };

    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Header />
            <main className="flex-1">
                <div className="border-b border-cq-border bg-cq-bg-subtle">
                    <div className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) pb-10 pt-6 sm:pb-12">
                        <Breadcrumbs
                            items={[
                                { name: "Home", href: "/" },
                                { name: "Blog", href: "/blog" },
                            ]}
                        />
                        <h1 className="mt-6 text-cq-h1 text-cq-navy">Calculator guides and worked examples</h1>
                        <p className="mt-3 max-w-3xl text-cq-body-lg text-cq-text-muted">
                            Explanations of the formulas behind CalQuanta&apos;s calculators, with worked examples you can
                            reproduce. Each guide links to the calculator it explains and states the assumptions it uses.
                        </p>
                        <form action="/blog" method="get" role="search" className="mt-6 flex max-w-xl gap-2">
                            {activeTopic && <input type="hidden" name="topic" value={activeTopic.slug} />}
                            <label htmlFor="blog-search" className="sr-only">
                                Search guides
                            </label>
                            <input
                                id="blog-search"
                                name="q"
                                type="search"
                                defaultValue={query}
                                placeholder="Search guides, e.g. mortgage, BMI, subnet"
                                className="cq-tool-input"
                            />
                            <button type="submit" className="cq-tool-action-primary">
                                Search
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) py-10 sm:py-12">
                    <nav aria-label="Guide topics">
                        <ul className="flex flex-wrap gap-2">
                            <li>
                                <Link href={topicHref()} aria-current={!activeTopic ? "page" : undefined} className="cq-chip">
                                    All guides <span className="cq-chip-count">{blogPosts.length}</span>
                                </Link>
                            </li>
                            {blogTopics.map((topic) => (
                                <li key={topic.slug}>
                                    <Link
                                        href={topicHref(topic.slug)}
                                        aria-current={activeTopic?.slug === topic.slug ? "page" : undefined}
                                        className="cq-chip"
                                    >
                                        {topic.label} <span className="cq-chip-count">{getPostsByTopic(topic.slug).length}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {filtering ? (
                        <section aria-labelledby="results-heading" className="mt-10">
                            <h2 id="results-heading" className="cq-section-title">
                                {activeTopic ? activeTopic.label : "All guides"}
                                {query && <> matching &ldquo;{query}&rdquo;</>}
                            </h2>
                            <p className="cq-section-lead" role="status">
                                {results.length === 1 ? "1 guide" : `${results.length} guides`}
                                {activeTopic && !query && <> &middot; {activeTopic.description}</>}
                            </p>
                            {activeTopic && <TopicCalculatorLinks categories={activeTopic.calculatorCategories} />}
                            {results.length > 0 ? (
                                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {results.map((post) => (
                                        <ArticleCard key={post.slug} post={post} />
                                    ))}
                                </div>
                            ) : (
                                <div className="cq-callout mt-6">
                                    <p className="font-semibold">No guides match that search.</p>
                                    <p className="mt-1 text-cq-small text-cq-text-muted">
                                        Try a shorter word, or{" "}
                                        <Link className="cq-text-action" href="/blog">
                                            browse all guides
                                        </Link>
                                        . You can also{" "}
                                        <Link className="cq-text-action" href="/tools">
                                            search the calculators
                                        </Link>
                                        .
                                    </p>
                                </div>
                            )}
                        </section>
                    ) : (
                        <>
                            {featured && (
                                <section aria-labelledby="featured-heading" className="mt-10">
                                    <h2 id="featured-heading" className="sr-only">
                                        Featured guide
                                    </h2>
                                    <article className="cq-calc-card md:flex-row md:items-center md:gap-10 md:p-8">
                                        <div className="md:flex-1">
                                            <p className="cq-article-card-meta">
                                                Featured &middot; {getTopic(featured.slug)?.label} &middot; {readMinutes(featured)}
                                            </p>
                                            <h3 className="mt-2 text-cq-h2 text-cq-navy">
                                                <Link href={`/blog/${featured.slug}`} className="cq-stretched-link outline-none hover:text-cq-blue">
                                                    {featured.title}
                                                </Link>
                                            </h3>
                                            <p className="mt-3 max-w-2xl text-cq-body text-cq-text-muted">{featured.description}</p>
                                            <p className="mt-4 text-cq-caption text-cq-text-muted">
                                                <time dateTime={featured.date}>{formatArticleDate(featured.date)}</time>
                                            </p>
                                        </div>
                                        <span aria-hidden="true" className="cq-tool-action-primary mt-6 self-start md:mt-0 md:self-center">
                                            Read the guide
                                        </span>
                                    </article>
                                </section>
                            )}

                            {blogTopics.map((topic) => {
                                const posts = getPostsByTopic(topic.slug).filter((post) => post.slug !== featuredArticleSlug);
                                return (
                                    <section key={topic.slug} aria-labelledby={`topic-${topic.slug}`} className="mt-14">
                                        <div className="flex flex-wrap items-end justify-between gap-3">
                                            <div>
                                                <h2 id={`topic-${topic.slug}`} className="cq-section-title">
                                                    {topic.label}
                                                </h2>
                                                <p className="cq-section-lead">{topic.description}</p>
                                                <TopicCalculatorLinks categories={topic.calculatorCategories} />
                                            </div>
                                            <Link href={topicHref(topic.slug)} className="cq-text-action">
                                                All {getPostsByTopic(topic.slug).length} {topic.label} guides
                                            </Link>
                                        </div>
                                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                            {posts.map((post) => (
                                                <ArticleCard key={post.slug} post={post} />
                                            ))}
                                        </div>
                                    </section>
                                );
                            })}

                            {ungrouped.length > 0 && (
                                <section aria-labelledby="topic-more" className="mt-14">
                                    <h2 id="topic-more" className="cq-section-title">
                                        More guides
                                    </h2>
                                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                        {ungrouped.map((post) => (
                                            <ArticleCard key={post.slug} post={post} />
                                        ))}
                                    </div>
                                </section>
                            )}
                        </>
                    )}

                    <p className="mt-14 border-t border-cq-border pt-6 text-cq-small text-cq-text-muted">
                        Guides are written and reviewed as described in our{" "}
                        <Link className="cq-text-action" href="/editorial-policy">
                            editorial policy
                        </Link>
                        . Figures that depend on a tax year or published limit say which year they use.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}

