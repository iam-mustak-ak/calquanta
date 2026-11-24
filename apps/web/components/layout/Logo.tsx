import Link from "next/link";
import { cx } from "./cx";

/** CalQuanta mark: a calculator keypad in a navy tile with a teal accent key. Decorative (the wordmark names the link). */
export function LogoMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={cx("size-8 shrink-0", className)}>
            <rect width="32" height="32" rx="8" fill="var(--cq-navy)" />
            <rect x="8" y="7" width="16" height="5" rx="1.5" fill="#ffffff" opacity="0.92" />
            <rect x="8" y="15" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
            <rect x="14" y="15" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
            <rect x="20" y="15" width="4" height="4" rx="1" fill="var(--cq-teal)" />
            <rect x="8" y="21" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
            <rect x="14" y="21" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
            <rect x="20" y="21" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
        </svg>
    );
}

/** Home link with mark and wordmark. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
    return (
        <Link
            href="/"
            onClick={onClick}
            className={cx("cq-logo", className)}
        >
            <LogoMark />
            <span>CalQuanta</span>
            <span className="sr-only"> home</span>
        </Link>
    );
}
