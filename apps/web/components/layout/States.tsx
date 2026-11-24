import type { ReactNode } from "react";
import { cqCn } from "@workspace/ui/lib/cq";

/**
 * Loading indicator. The spinner only animates when the user allows motion; the
 * text label is always present so the state never depends on animation alone.
 */
export function LoadingState({ label = "Loading…", className }: { label?: string; className?: string }) {
    return (
        <div role="status" className={cqCn("flex items-center justify-center gap-3 py-8 font-cq-sans text-cq-small text-cq-text-muted", className)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 motion-safe:animate-spin">
                <circle cx="12" cy="12" r="9" fill="none" stroke="var(--cq-border)" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--cq-blue)" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span>{label}</span>
        </div>
    );
}

/** Friendly "nothing here" message with an optional next step. */
export function EmptyState({
    title,
    description,
    action,
    className,
}: {
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    className?: string;
}) {
    return (
        <div className={cqCn("flex flex-col items-center gap-2 px-4 py-10 text-center font-cq-sans", className)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="mb-1 size-8 text-cq-teal">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            <p className="text-cq-body font-semibold text-cq-text">{title}</p>
            {description && <p className="max-w-sm text-cq-small text-cq-text-muted">{description}</p>}
            {action && <div className="mt-3">{action}</div>}
        </div>
    );
}
