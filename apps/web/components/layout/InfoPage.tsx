import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { generateBreadcrumbJsonLd } from "@/data/seo";

/** Trust and informational pages, in footer order. */
export const infoPages = [
    { href: "/about", label: "About CalQuanta" },
    { href: "/editorial-policy", label: "Editorial policy" },
    { href: "/content-review-policy", label: "Content review policy" },
    { href: "/disclaimer", label: "Disclaimer" },
    { href: "/privacy-policy", label: "Privacy policy" },
    { href: "/terms-of-service", label: "Terms of service" },
    { href: "/contact", label: "Contact" },
] as const;

/**
 * Shared layout for About, policies and other informational pages (Phase 5):
 * breadcrumbs (+ BreadcrumbList), a single H1, optional "last updated" date,
 * article typography for the body and links to the other trust pages.
 */
export function InfoPage({
    path,
    title,
    intro,
    updated,
    children,
}: {
    path: string;
    title: string;
    intro?: ReactNode;
    /** ISO date of the last substantive change, shown as "Last updated". */
    updated?: string;
    children: ReactNode;
}) {
    const crumbs = [
        { name: "Home", url: "/" },
        { name: title, url: path },
    ];
    const updatedLabel = updated
        ? new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${updated}T00:00:00Z`))
        : null;
    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbJsonLd(crumbs)) }} />
            <Header />
            <main className="flex-1">
                <div className="cq-article-page">
                    <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.url }))} />
                    <header className="cq-article-header">
                        <h1 className="cq-article-h1">{title}</h1>
                        {intro && <p className="cq-article-lead">{intro}</p>}
                        {updatedLabel && (
                            <p className="cq-article-meta">
                                Last updated <time dateTime={updated}>{updatedLabel}</time>
                            </p>
                        )}
                    </header>
                    <div className="cq-article-grid">
                        <nav aria-label="Site information" className="cq-toc">
                            <p className="cq-toc-title">Site information</p>
                            <ol>
                                {infoPages.map((page) => (
                                    <li key={page.href}>
                                        <Link href={page.href} aria-current={page.href === path ? "page" : undefined} className="aria-[current=page]:font-semibold aria-[current=page]:text-cq-text">
                                            {page.label}
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                        <div className="cq-article">{children}</div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
