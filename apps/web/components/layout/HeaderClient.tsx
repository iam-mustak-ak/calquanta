"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { cx } from "./cx";
import { Logo } from "./Logo";
import { primaryLinks, type NavCategory } from "./nav-links";
import { SearchDialog } from "./SearchDialog";

const noopSubscribe = () => () => {};
const clientShortcut = () => (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K");

const focusRing ="outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-cq-blue";

function SearchIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("size-5 shrink-0", className)}>
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
    );
}

function BookmarkIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("size-5 shrink-0", className)}>
            <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
    );
}

function Chevron({ open }: { open: boolean }) {
    return (
        <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className={cx("size-4 transition-transform duration-(--cq-duration-fast) ease-cq", open && "rotate-180")}
        >
            <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Desktop link with an active indicator (underline bar + weight), not colour alone. */
function NavItem({ href, label, active, exact }: { href: string; label: string; active: boolean; exact: boolean }) {
    return (
        <Link
            href={href}
            aria-current={active && exact ? "page" : undefined}
            data-active={active || undefined}
            className="cq-nav-item cq-focus"
        >
            {label}
        </Link>
    );
}

/** Desktop "Categories" disclosure. Links stay in the HTML when closed (hidden attribute), so they remain crawlable. */
function CategoriesMenu({ categories, totalCount }: { categories: NavCategory[]; totalCount: number }) {
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const panelId = useId();
    const pathname = usePathname();
    const [lastPathname, setLastPathname] = useState(pathname);

    // Close after navigation (adjusting state during render, as React recommends over an effect).
    if (pathname !== lastPathname) {
        setLastPathname(pathname);
        setOpen(false);
    }

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: PointerEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKeyDown = (event: globalThis.KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div
            ref={wrapperRef}
            className="relative"
            onBlur={(event) => {
                if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
            }}
        >
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((value) => !value)}
                className="cq-nav-item cq-focus gap-1 aria-expanded:bg-cq-bg-subtle aria-expanded:text-cq-text"
            >
                Categories
                <Chevron open={open} />
            </button>
            <div
                id={panelId}
                hidden={!open}
                className="cq-nav-panel"
            >
                <ul className="grid grid-cols-2 gap-1">
                    {categories.map((category) => (
                        <li key={category.slug}>
                            <Link
                                href={category.href}
                                onClick={() => setOpen(false)}
                                className="cq-panel-link"
                            >
                                <span className="cq-panel-row">
                                    <span className="cq-panel-title">{category.label}</span>
                                    {category.count !== undefined && (
                                        <span className="cq-panel-meta tabular-nums">
                                            {category.count}
                                            <span className="sr-only"> calculators</span>
                                        </span>
                                    )}
                                </span>
                                <span className="cq-panel-meta">{category.description}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-2 border-t border-cq-border px-3 pt-3">
                    <Link href="/tools" onClick={() => setOpen(false)} className="cq-focus rounded-cq-sm text-cq-small font-semibold text-cq-blue hover:underline">
                        View all {totalCount} calculators
                    </Link>
                </div>
            </div>
        </div>
    );
}

/** Full-height mobile/tablet menu in a native modal dialog (focus trap, Escape, focus return). */
function MobileMenu({
    open,
    onClose,
    onOpenSearch,
    categories,
    totalCount,
    pathname,
    titleId,
}: {
    open: boolean;
    onClose: () => void;
    onOpenSearch: () => void;
    categories: NavCategory[];
    totalCount: number;
    pathname: string;
    titleId: string;
}) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            document.documentElement.style.overflow = "hidden";
        } else if (!open && dialog.open) dialog.close();
        if (!open) document.documentElement.style.overflow = "";
    }, [open]);

    const linkClass = (active: boolean) =>
        cx(
            "flex min-h-12 items-center justify-between rounded-cq-md px-3 text-cq-body font-semibold",
            active ? "bg-cq-blue-subtle text-cq-navy" : "text-cq-text hover:bg-cq-bg-subtle",
            focusRing,
            "focus-visible:outline-offset-0",
        );

    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => event.target === ref.current && onClose()}
            className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm border-l border-cq-border bg-cq-bg p-0 font-cq-sans text-cq-text shadow-cq-md backdrop:bg-cq-navy/45"
        >
            {/* Contents render only while open: they are interactive-only, and the same
                destinations are crawlable in the desktop navigation and the footer. */}
            {open && (
            <div className="flex h-full flex-col">
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-cq-border px-4">
                    {/* Not a heading element, so it never precedes the page's <h1> in the outline. */}
                    <p id={titleId} className="text-cq-body font-semibold">
                        Menu
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className={cx("inline-flex size-11 items-center justify-center rounded-cq-md text-cq-text hover:bg-cq-bg-subtle", focusRing)}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
                            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
                <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
                    <button
                        type="button"
                        onClick={onOpenSearch}
                        className={cx(
                            "mb-4 flex h-12 w-full items-center gap-3 rounded-cq-md border border-cq-border-strong px-4 text-left text-cq-body text-cq-text-muted",
                            focusRing,
                        )}
                    >
                        <SearchIcon />
                        Search calculators
                    </button>
                    <ul className="flex flex-col gap-1">
                        <li>
                            <Link href="/" onClick={onClose} aria-current={pathname === "/" ? "page" : undefined} className={linkClass(pathname === "/")}>
                                Home
                            </Link>
                        </li>
                        {primaryLinks.map((link) => {
                            const active = link.match(pathname);
                            return (
                                <li key={link.href}>
                                    <Link href={link.href} onClick={onClose} aria-current={pathname === link.href ? "page" : undefined} className={linkClass(active)}>
                                        {link.label === "Calculators" ? `All calculators (${totalCount})` : link.label}
                                    </Link>
                                </li>
                            );
                        })}
                        <li>
                            <Link href="/bookmarks" onClick={onClose} aria-current={pathname === "/bookmarks" ? "page" : undefined} className={linkClass(pathname === "/bookmarks")}>
                                Bookmarks
                            </Link>
                        </li>
                    </ul>
                    <p className="mt-6 px-3 pb-2 text-cq-caption font-semibold uppercase tracking-[0.08em] text-cq-text-muted">Categories</p>
                    <ul className="flex flex-col gap-1">
                        {categories.map((category) => (
                            <li key={category.slug}>
                                <Link href={category.href} onClick={onClose} className={linkClass(false)}>
                                    <span>{category.label}</span>
                                    {category.count !== undefined && (
                                        <span className="text-cq-small font-normal tabular-nums text-cq-text-muted">
                                            {category.count}
                                            <span className="sr-only"> calculators</span>
                                        </span>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            )}
        </dialog>
    );
}

export function HeaderClient({ categories, totalCount }: { categories: NavCategory[]; totalCount: number }) {
    const pathname = usePathname() ?? "/";
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [lastPathname, setLastPathname] = useState(pathname);
    // Platform-specific label; the server snapshot keeps hydration consistent.
    const shortcut = useSyncExternalStore(noopSubscribe, clientShortcut, () => "Ctrl K");
    const menuTitleId = useId();

    const openSearch = useCallback(() => {
        setMenuOpen(false);
        setSearchOpen(true);
    }, []);

    // Close overlays after navigation (adjusting state during render instead of in an effect).
    if (pathname !== lastPathname) {
        setLastPathname(pathname);
        setMenuOpen(false);
        setSearchOpen(false);
    }

    // Ctrl/⌘+K anywhere, or "/" when not typing, opens search.
    useEffect(() => {
        const onKeyDown = (event: globalThis.KeyboardEvent) => {
            const target = event.target as HTMLElement | null;
            const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
            if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                openSearch();
            } else if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
                event.preventDefault();
                openSearch();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [openSearch]);

    return (
        <>
            <div className="mx-auto flex h-16 w-full max-w-cq-xl items-center gap-3 px-(--cq-gutter) lg:gap-6">
                <Logo />

                <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
                    <NavItem href="/tools" label="Calculators" active={primaryLinks[0]!.match(pathname)} exact={pathname === "/tools"} />
                    <CategoriesMenu categories={categories} totalCount={totalCount} />
                    {primaryLinks.slice(1).map((link) => (
                        <NavItem key={link.href} href={link.href} label={link.label} active={link.match(pathname)} exact={pathname === link.href} />
                    ))}
                </nav>

                <div className="ml-auto flex items-center gap-2">
                    {/* A real link to the directory: works without JavaScript; enhanced into the search dialog. */}
                    <Link
                        href="/tools"
                        onClick={(event) => {
                            event.preventDefault();
                            openSearch();
                        }}
                        aria-haspopup="dialog"
                        aria-label="Search calculators"
                        className="cq-search-trigger cq-focus"
                    >
                        <SearchIcon className="size-4" />
                        <span className="flex-1 truncate whitespace-nowrap text-left">
                            Search<span className="hidden xl:inline"> calculators</span>
                        </span>
                        <kbd aria-hidden="true" className="cq-kbd">
                            {shortcut}
                        </kbd>
                    </Link>
                    <button
                        type="button"
                        onClick={openSearch}
                        aria-label="Search calculators"
                        aria-haspopup="dialog"
                        className="cq-icon-btn cq-focus md:hidden"
                    >
                        <SearchIcon />
                    </button>
                    <Link
                        href="/bookmarks"
                        aria-current={pathname === "/bookmarks" ? "page" : undefined}
                        className="cq-nav-item cq-focus hidden gap-2 aria-[current=page]:bg-cq-blue-subtle aria-[current=page]:text-cq-navy lg:inline-flex"
                    >
                        <BookmarkIcon className="size-4" />
                        <span className="sr-only xl:not-sr-only">Bookmarks</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-haspopup="dialog"
                        aria-expanded={menuOpen}
                        className="cq-menu-btn cq-focus lg:hidden"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                        </svg>
                        Menu
                    </button>
                </div>
            </div>

            <MobileMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                onOpenSearch={openSearch}
                categories={categories}
                totalCount={totalCount}
                pathname={pathname}
                titleId={menuTitleId}
            />
            <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} categories={categories} />
        </>
    );
}
