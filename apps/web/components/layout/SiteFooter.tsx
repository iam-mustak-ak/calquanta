import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { getNavCategories, totalToolCount } from "./nav-data";
import { featuredCalculatorLinks, type NavLink } from "./nav-links";

// Shared classes defined in app/content.css (kept out of every page's HTML/RSC payload).
const linkClass = "cq-footer-link cq-focus";

function FooterColumn({ title, links, children }: { title: string; links?: NavLink[]; children?: ReactNode }) {
    return (
        <nav aria-label={title} className="flex flex-col gap-4">
            <h2 className="text-cq-caption font-semibold uppercase tracking-[0.08em] text-cq-text">{title}</h2>
            <ul className="flex flex-col gap-3">
                {links?.map((link) => (
                    <li key={link.href}>
                        <Link href={link.href} className={linkClass}>
                            {link.label}
                        </Link>
                    </li>
                ))}
                {children}
            </ul>
        </nav>
    );
}

/**
 * Global site footer. Lists only pages that exist today; Contact, Editorial Policy,
 * Content Review Policy and Disclaimer pages are added in Phase 5 and linked then.
 * No social profiles or company details are shown because none are verified.
 */
export function SiteFooter() {
    // Rendered at build time for static pages, so it updates with each deployment.
    const year = new Date().getFullYear();
    const categories = getNavCategories();

    return (
        <footer className="border-t border-cq-border bg-cq-bg-subtle font-cq-sans text-cq-text print:hidden">
            <div className="mx-auto w-full max-w-cq-xl px-(--cq-gutter) py-12 lg:py-16">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_0.8fr] lg:gap-8">
                    <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
                        <Logo />
                        <p className="max-w-xs text-cq-small text-cq-text-muted">
                            Free online calculators for finance, health, dates, technology and everyday math, with clear explanations of how each result is
                            calculated.
                        </p>
                        <p className="text-cq-small text-cq-text-muted">Free to use. No account required.</p>
                    </div>

                    <FooterColumn title="Categories" links={categories.map(({ label, href }) => ({ label, href }))} />

                    <FooterColumn title="Calculators" links={featuredCalculatorLinks}>
                        <li>
                            <Link href="/tools" className="cq-footer-link cq-focus font-semibold text-cq-blue">
                                All {totalToolCount} calculators
                            </Link>
                        </li>
                    </FooterColumn>

                    <FooterColumn
                        title="Resources"
                        links={[
                            { label: "Blog and guides", href: "/blog" },
                            { label: "About CalQuanta", href: "/about" },
                            { label: "How we calculate", href: "/about#methodology" },
                            { label: "Editorial policy", href: "/editorial-policy" },
                            { label: "Content review policy", href: "/content-review-policy" },
                            { label: "Bookmarks", href: "/bookmarks" },
                            { label: "Contact", href: "/contact" },
                        ]}
                    />

                    <FooterColumn
                        title="Legal"
                        links={[
                            { label: "Privacy Policy", href: "/privacy-policy" },
                            { label: "Terms of Service", href: "/terms-of-service" },
                            { label: "Disclaimer", href: "/disclaimer" },
                        ]}
                    />
                </div>

                <div className="mt-12 flex flex-col gap-3 border-t border-cq-border pt-6 text-cq-caption text-cq-text-muted md:flex-row md:items-start md:justify-between md:gap-8">
                    <p>© {year} CalQuanta. All rights reserved.</p>
                    <p className="max-w-2xl md:text-right">
                        Results are estimates for general information and are not financial, tax, legal or medical advice.
                    </p>
                </div>
            </div>
        </footer>
    );
}
