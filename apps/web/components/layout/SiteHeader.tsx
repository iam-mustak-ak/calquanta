import { HeaderClient } from "./HeaderClient";
import { getNavCategories, totalToolCount } from "./nav-data";

/**
 * Global site header (server component). Counts come from the tool registry on the
 * server, so the client part only receives six small objects.
 *
 * The skip link jumps to an anchor placed directly after the header, which is where
 * every page's own content (breadcrumbs or <main>) begins, without editing pages.
 */
export function SiteHeader() {
    return (
        <>
            <a
                href="#main-content"
                className="cq-skip-link"
            >
                Skip to main content
            </a>
            <header className="sticky top-0 z-40 border-b border-cq-border bg-cq-bg font-cq-sans print:hidden">
                <HeaderClient categories={getNavCategories()} totalCount={totalToolCount} />
            </header>
            <div id="main-content" tabIndex={-1} className="outline-none" />
        </>
    );
}
