import { blogPosts, type BlogPost } from "./posts";
import { toolGuideSlugs } from "./guides";
import { toolsData, type Tool } from "./tools";

/**
 * Blog topics (Phase 5). The 45 published articles used 19 ad-hoc categories, several with a single article.
 * Topics group them into clusters that each hold several real articles; the original `category` is kept
 * in posts.ts and shown nowhere else, so no published data is lost. Every published slug is mapped below;
 * articles with no fitting topic stay listed on the blog under "More guides".
 */
export const blogTopics = [
    {
        slug: "personal-finance",
        label: "Personal Finance",
        description: "Mortgages, loans, credit cards, saving, investing and retirement accounts.",
        calculatorCategories: ["finance"],
    },
    {
        slug: "business-tax",
        label: "Business & Tax",
        description: "Paycheck taxes, estate tax, and QR codes and barcodes for small businesses.",
        calculatorCategories: ["finance", "tech"],
    },
    {
        slug: "health-fitness",
        label: "Health & Fitness",
        description: "BMI, body fat, calories and ideal-weight formulas, with their limits.",
        calculatorCategories: ["health"],
    },
    {
        slug: "technology",
        label: "Technology",
        description: "Internet speed, networking, binary, passwords, cron, QR codes and barcodes.",
        calculatorCategories: ["tech"],
    },
    {
        slug: "everyday-math-science",
        label: "Everyday Math & Science",
        description: "Dates, ages, tips, grades, and speed and motion problems.",
        calculatorCategories: ["time", "education", "science"],
    },
] as const;

export type BlogTopicSlug = (typeof blogTopics)[number]["slug"];
export type BlogTopic = (typeof blogTopics)[number];

const topicBySlug: Record<string, BlogTopicSlug> = {
    // Personal finance
    "mortgage-payment-vs-principal-interest-example": "personal-finance",
    "extra-100-student-loan-payment-example": "personal-finance",
    "2026-401k-contribution-limits": "personal-finance",
    "401k-retirement-calculator-guide": "personal-finance",
    "5-steps-to-retire-millionaire-with-401k-calculator": "personal-finance",
    "understanding-amortization-schedules-guide": "personal-finance",
    "ultimate-auto-loan-estimator-guide": "personal-finance",
    "ultimate-compound-interest-guide": "personal-finance",
    "ultimate-credit-card-payoff-guide": "personal-finance",
    "ultimate-emergency-fund-calculator-guide": "personal-finance",
    "ultimate-finance-tvm-calculator-guide": "personal-finance",
    "ultimate-inflation-purchasing-power-guide": "personal-finance",
    "ultimate-mortgage-calculator-guide": "personal-finance",
    "ultimate-roth-ira-calculator-guide": "personal-finance",
    "ultimate-stock-profit-calculator-guide": "personal-finance",
    "ultimate-student-loan-repayment-guide": "personal-finance",
    // Business & tax
    "ultimate-salary-paycheck-math-guide": "business-tax",
    "ultimate-estate-tax-calculator-guide": "business-tax",
    "how-to-create-qr-code-business-guide": "business-tax",
    "static-vs-dynamic-qr-codes-business-guide": "business-tax",
    "how-to-design-print-custom-barcode-labels-inventory": "business-tax",
    "importance-custom-fields-product-barcode-tagging-business": "business-tax",
    // Health & fitness
    "understanding-bmi-health-metrics-guide": "health-fitness",
    "ultimate-body-fat-percentage-guide": "health-fitness",
    "ultimate-calorie-tdee-nutrition-guide": "health-fitness",
    "ultimate-guide-ideal-body-weight-formulas": "health-fitness",
    "ideal-body-weight-vs-healthy-bmi-comparison": "health-fitness",
    "why-body-frame-size-matters-ideal-weight-wrist": "health-fitness",
    // Technology
    "cron-every-15-minutes-examples-time-zones": "technology",
    "mbps-vs-mb-per-second-download-time": "technology",
    "understanding-bandwidth-internet-speed-guide": "technology",
    "ultimate-binary-converter-guide": "technology",
    "ultimate-ip-subnet-mask-guide": "technology",
    "ultimate-password-security-guide": "technology",
    "ultimate-guide-qr-code-design-branding": "technology",
    "qr-code-best-practices-scanning-guide": "technology",
    "ultimate-guide-barcode-symbologies-retail-logistics": "technology",
    // Everyday math & science
    "ultimate-age-calculator-guide": "everyday-math-science",
    "ultimate-date-calculator-guide": "everyday-math-science",
    "ultimate-date-duration-calculator-guide": "everyday-math-science",
    "ultimate-tip-calculator-guide": "everyday-math-science",
    "ultimate-gpa-calculator-guide": "everyday-math-science",
    "ultimate-speed-distance-time-guide": "everyday-math-science",
    "ultimate-velocity-kinematics-guide": "everyday-math-science",
};

/**
 * Articles kept published but held back from featuring, related-article and calculator suggestions
 * until the owner reviews them (see CALQUANTA-PHASE-5-REPORT.md, section 10).
 */
export const articlesUnderReview = new Set(["watch-fifa-world-cup-2026-live-free-streaming-guide"]);

/** Featured on the blog index: a recent, worked-example article on the site's most-used calculator. */
export const featuredArticleSlug = "mortgage-payment-vs-principal-interest-example";

/** Primary sources already cited by articles (moved here from ArticleDetails, unchanged). */
const sourcesByKeyword: { match: (slug: string) => boolean; sources: { name: string; url: string }[] }[] = [
    {
        match: (slug) => slug.includes("401k"),
        sources: [{ name: "IRS: 2026 retirement contribution limits", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" }],
    },
    {
        match: (slug) => slug.includes("roth-ira"),
        sources: [{ name: "IRS: 2026 IRA limits and income ranges", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" }],
    },
    {
        match: (slug) => slug.includes("estate-tax"),
        sources: [{ name: "IRS: estate and gift tax updates", url: "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax" }],
    },
    {
        match: (slug) => slug.includes("salary"),
        sources: [
            { name: "IRS: 2026 tax guidance", url: "https://www.irs.gov/publications/p505" },
            { name: "SSA: wage bases by year", url: "https://www.ssa.gov/oact/cola/cbb.html" },
        ],
    },
    {
        match: (slug) => slug.includes("inflation"),
        sources: [{ name: "BLS: CPI-U annual averages", url: "https://www.bls.gov/regions/northeast/data/consumerpriceindex_us_table.htm" }],
    },
    {
        match: (slug) => slug.includes("mortgage"),
        sources: [{ name: "CFPB: understanding a Loan Estimate", url: "https://www.consumerfinance.gov/owning-a-home/loan-estimate/" }],
    },
];

export function getPost(slug: string): BlogPost {
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) throw new Error(`Missing article metadata: ${slug}`);
    return post;
}

export function getTopic(slug: string): BlogTopic | undefined {
    const key = topicBySlug[slug];
    return blogTopics.find((topic) => topic.slug === key);
}

export function getArticleSources(slug: string) {
    return sourcesByKeyword.find((entry) => entry.match(slug))?.sources ?? [];
}

/** Calculators this article explains (the same explicit mapping calculator pages use to link back). */
export function getArticleTools(slug: string): Tool[] {
    if (articlesUnderReview.has(slug)) return [];
    return toolsData.filter((tool) => toolGuideSlugs[tool.href.split("/")[2] ?? ""]?.includes(slug));
}

/** Up to `limit` other articles: same topic first (sharing a calculator ranks higher), newest first. */
export function getRelatedArticles(slug: string, limit = 3): BlogPost[] {
    const topic = topicBySlug[slug];
    if (!topic || articlesUnderReview.has(slug)) return [];
    const tools = new Set(getArticleTools(slug).map((tool) => tool.href));
    const score = (post: BlogPost) => getArticleTools(post.slug).filter((tool) => tools.has(tool.href)).length;
    return blogPosts
        .filter((post) => post.slug !== slug && topicBySlug[post.slug] === topic && !articlesUnderReview.has(post.slug))
        .sort((a, b) => score(b) - score(a) || (b.updatedAt ?? b.date).localeCompare(a.updatedAt ?? a.date))
        .slice(0, limit);
}

/** Posts in a topic, newest first. Articles without a topic are returned for `undefined`. */
export function getPostsByTopic(topic: BlogTopicSlug | undefined): BlogPost[] {
    return blogPosts
        .filter((post) => topicBySlug[post.slug] === topic)
        .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
/** "2026-11-08" -> "November 8, 2026" (formatted in UTC so the date never shifts by time zone). */
export function formatArticleDate(iso: string) {
    return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}

export function readMinutes(post: BlogPost) {
    return post.readTime.replace(/ read$/, "");
}
