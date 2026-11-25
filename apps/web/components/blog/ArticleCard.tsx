import Link from "next/link";
import type { BlogPost } from "@/data/posts";
import { formatArticleDate, getTopic, readMinutes } from "@/data/blog";

/** Card for an article: topic, title (stretched link), excerpt and publication date. */
export function ArticleCard({ post, headingLevel = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
    const topic = getTopic(post.slug);
    const Heading = headingLevel;
    return (
        <article className="cq-calc-card">
            <p className="cq-article-card-meta">
                {topic ? topic.label : "Guide"}
                <span aria-hidden="true"> · </span>
                {readMinutes(post)}
            </p>
            <Heading className="mt-2 text-cq-h3 text-cq-text">
                <Link href={`/blog/${post.slug}`} className="cq-stretched-link outline-none hover:text-cq-blue">
                    {post.title}
                </Link>
            </Heading>
            <p className="mt-2 line-clamp-3 flex-1 text-cq-small text-cq-text-muted">{post.description}</p>
            <p className="mt-4 text-cq-caption text-cq-text-muted">
                <time dateTime={post.date}>{formatArticleDate(post.date)}</time>
                {post.updatedAt && post.updatedAt !== post.date && (
                    <>
                        <span aria-hidden="true"> · </span>Updated <time dateTime={post.updatedAt}>{formatArticleDate(post.updatedAt)}</time>
                    </>
                )}
            </p>
        </article>
    );
}
