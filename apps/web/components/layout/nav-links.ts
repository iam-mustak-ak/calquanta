/**
 * Client-safe navigation model (no registry imports, so it adds almost nothing
 * to the header's JavaScript). Counts are added server-side in nav-data.ts.
 *
 * Category links point at the existing directory filters (`/tools?sector=…`),
 * which the directory already renders server-side with a unique sector guide
 * and which canonicalise to `/tools`. Phase 3 can repoint them to dedicated
 * category pages here, in one place.
 */
export interface NavLink {
    label: string;
    href: string;
}

export interface NavCategory extends NavLink {
    slug: string;
    description: string;
    /** Number of calculators in the category, from the registry. */
    count?: number;
}

export const categoryLinks: NavCategory[] = [
    { slug: "finance", label: "Finance", href: "/tools?sector=finance", description: "Loans, mortgages, savings, retirement and pay" },
    { slug: "health", label: "Health & Fitness", href: "/tools?sector=health", description: "BMI, calories, body fat, pace and pregnancy" },
    { slug: "time", label: "Date & Time", href: "/tools?sector=time", description: "Age, durations, business days and time cards" },
    { slug: "tech", label: "Technology", href: "/tools?sector=tech", description: "Developer, network, security and code tools" },
    { slug: "science", label: "Science", href: "/tools?sector=science", description: "Speed, velocity, temperature and units" },
    { slug: "education", label: "Education & Math", href: "/tools?sector=education", description: "GPA, grades, percentages and word counts" },
];

/** Primary links; `match` marks the active section from the pathname. */
export const primaryLinks: (NavLink & { match: (pathname: string) => boolean })[] = [
    { label: "Calculators", href: "/tools", match: (p) => p === "/tools" || p.startsWith("/tools/") },
    { label: "Blog", href: "/blog", match: (p) => p === "/blog" || p.startsWith("/blog/") },
    { label: "About", href: "/about", match: (p) => p === "/about" },
];

/** Calculators the previous footer linked to; kept so those internal links are preserved. */
export const featuredCalculatorLinks: NavLink[] = [
    { label: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
    { label: "Amortization Schedule", href: "/tools/amortization-schedule" },
    { label: "Auto Loan Calculator", href: "/tools/auto-loan-estimator" },
    { label: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
];
