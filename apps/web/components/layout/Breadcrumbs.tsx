import Link from "next/link";
import { cqCn } from "@workspace/ui/lib/cq";

export interface BreadcrumbItem {
    name: string;
    href: string;
}

/**
 * Visible breadcrumb trail. The last item is the current page (aria-current, not a link).
 * Structured data is emitted separately by the caller (see ToolBreadcrumbs) so pages that
 * already output BreadcrumbList JSON-LD keep exactly the same schema.
 */
export function Breadcrumbs({ items, className, id }: { items: BreadcrumbItem[]; className?: string; id?: string }) {
    return (
        <nav id={id} aria-label="Breadcrumb" className={cqCn("font-cq-sans text-cq-small print:hidden", className)}>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-cq-text-muted">
                {items.map((item, index) => {
                    const last = index === items.length - 1;
                    return (
                        <li key={item.href} className="flex min-w-0 items-center gap-1.5">
                            {index > 0 && (
                                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 shrink-0 text-cq-border-strong">
                                    <path d="m6 3.5 4.5 4.5L6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                            {last ? (
                                <span aria-current="page" className="truncate font-medium text-cq-text">
                                    {item.name}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="rounded-cq-sm underline-offset-4 hover:text-cq-blue hover:underline outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-cq-blue"
                                >
                                    {item.name}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
