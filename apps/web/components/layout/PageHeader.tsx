import type { ReactNode } from "react";
import { Container } from "@workspace/ui/components/cq/layout";
import { Eyebrow, Heading, Text } from "@workspace/ui/components/cq/typography";
import { cqCn } from "@workspace/ui/lib/cq";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

/**
 * Standard page heading block: optional breadcrumbs and eyebrow, the page's single
 * <h1>, a short description and optional actions. Used by redesigned page templates
 * from Phase 3 onwards; existing pages keep their own headings until they migrate.
 */
export function PageHeader({
    title,
    description,
    eyebrow,
    breadcrumbs,
    actions,
    size = "lg",
    tone = "subtle",
    className,
}: {
    title: ReactNode;
    description?: ReactNode;
    eyebrow?: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    actions?: ReactNode;
    size?: "md" | "lg" | "xl";
    tone?: "default" | "subtle";
    className?: string;
}) {
    return (
        <div className={cqCn("border-b border-cq-border", tone === "subtle" ? "bg-cq-bg-subtle" : "bg-cq-bg", className)}>
            <Container size={size} className="flex flex-col gap-4 py-8 sm:py-10 lg:py-12">
                {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Heading as="h1" size="h1" className="max-w-4xl">
                    {title}
                </Heading>
                {description && (
                    <Text size="lg" tone="muted" className="max-w-3xl">
                        {description}
                    </Text>
                )}
                {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
            </Container>
        </div>
    );
}
