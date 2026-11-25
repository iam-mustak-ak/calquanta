import Link from "next/link";
import type { ReactNode } from "react";
import { CqButton } from "@workspace/ui/components/cq/button";
import { Container, Section } from "@workspace/ui/components/cq/layout";
import { Eyebrow } from "@workspace/ui/components/cq/typography";
import { CalculatorCard } from "@/components/discovery/CalculatorCard";
import {
    featuredCalculators,
    getHomeCategories,
    getLatestGuides,
    getWorkedExamples,
    heroQuickLinks,
    totalCalculators,
} from "./home-data";
import { HeroSearch } from "./HeroSearch";

/** Icon from the existing sprite (public/icons/content.svg): one <use> reference instead of inline paths. */
function SpriteIcon({ name, className = "size-5" }: { name: string; className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
            <use href={`/icons/content.svg#${name}`} />
        </svg>
    );
}

function SectionHeader({ id, title, lead, action }: { id: string; title: string; lead?: string; action?: ReactNode }) {
    return (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h2 id={id} className="cq-section-title">
                    {title}
                </h2>
                {lead && <p className="cq-section-lead">{lead}</p>}
            </div>
            {action}
        </div>
    );
}

/* -------------------------------------------------------------------------- */

export function HomeHero() {
    const examples = getWorkedExamples();
    return (
        <section aria-labelledby="home-title" className="border-b border-cq-border bg-cq-bg-subtle">
            <Container size="xl" className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14 lg:py-20">
                <div className="flex min-w-0 flex-col gap-6">
                    <Eyebrow>Free online calculators</Eyebrow>
                    <h1 id="home-title" className="text-cq-display text-balance text-cq-navy">
                        Smart calculators. Clearer decisions.
                    </h1>
                    <p className="max-w-xl text-cq-body-lg text-cq-text-muted">
                        Explore free online calculators for finance, technology, mathematics, health and everyday life. Get clear results with simple,
                        easy-to-use tools, and see how each one is calculated.
                    </p>
                    <div className="max-w-xl">
                        <HeroSearch />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-cq-small">
                        <span className="text-cq-text-muted">Try:</span>
                        {heroQuickLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="cq-focus rounded-full border border-cq-border bg-cq-bg px-3 py-1 font-medium text-cq-text hover:border-cq-blue hover:text-cq-blue"
                            >
                                {link.title}
                            </Link>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                        <CqButton asChild size="lg">
                            <Link href="/tools">Explore all {totalCalculators} calculators</Link>
                        </CqButton>
                        <CqButton asChild size="lg" variant="secondary">
                            <Link href="#categories">Browse categories</Link>
                        </CqButton>
                    </div>
                </div>

                <aside aria-labelledby="examples-title" className="min-w-0 rounded-cq-lg border border-cq-border bg-cq-bg p-5 shadow-cq-sm sm:p-6">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-cq-md bg-cq-navy text-cq-on-accent">
                            <SpriteIcon name="Calculator" className="size-4" />
                        </span>
                        <h2 id="examples-title" className="text-cq-h3 text-cq-text">
                            Worked examples
                        </h2>
                    </div>
                    <p className="mt-2 text-cq-small text-cq-text-muted">Calculated with the same formulas the calculators use.</p>
                    <ul className="mt-4 flex flex-col divide-y divide-cq-border">
                        {examples.map((example) => (
                            <li key={example.href} className="flex flex-col gap-1 py-4 first:pt-2 last:pb-0">
                                <p className="text-cq-small font-semibold text-cq-text">{example.label}</p>
                                <p className="text-cq-caption text-cq-text-muted">{example.inputs}</p>
                                <p className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="text-cq-h2 tabular-nums text-cq-navy">{example.value}</span>
                                    <span className="text-cq-caption text-cq-text-muted">{example.note}</span>
                                </p>
                                <Link href={example.href} className="cq-text-action w-fit">
                                    Try the {example.linkText}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </aside>
            </Container>
        </section>
    );
}

/* -------------------------------------------------------------------------- */

export function CategorySection() {
    const categories = getHomeCategories();
    return (
        <Section aria-labelledby="categories-title" id="categories" className="scroll-mt-20">
            <Container size="xl">
                <SectionHeader
                    id="categories-title"
                    title="Browse calculators by category"
                    lead="Start with the decision you need to make. Each category opens the directory filtered to its calculators, with guidance on choosing between them."
                />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <li key={category.slug} className="flex flex-col rounded-cq-lg border border-cq-border bg-cq-bg p-5 shadow-cq-xs sm:p-6">
                            <div className="flex items-center justify-between gap-3">
                                <span className="inline-flex size-11 items-center justify-center rounded-cq-md bg-cq-teal-subtle text-cq-teal-strong">
                                    <SpriteIcon name={category.icon} />
                                </span>
                                <span className="text-cq-caption font-semibold text-cq-text-muted">
                                    {category.count} calculator{category.count === 1 ? "" : "s"}
                                </span>
                            </div>
                            <h3 className="mt-4 text-cq-h3">
                                <Link href={category.href} className="cq-focus rounded-cq-sm text-cq-text hover:text-cq-blue hover:underline">
                                    {category.label} calculators
                                </Link>
                            </h3>
                            <p className="mt-2 text-cq-small text-cq-text-muted">{category.text}</p>
                            <ul className="mt-4 flex flex-col gap-1.5 border-t border-cq-border pt-4 text-cq-small">
                                {category.examples.map((example) => (
                                    <li key={example.href}>
                                        <Link href={example.href} className="cq-focus rounded-cq-sm text-cq-text underline-offset-4 hover:text-cq-blue hover:underline">
                                            {example.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <Link href={category.href} className="cq-text-action mt-4 w-fit">
                                View all {category.count} {category.label.toLowerCase()} calculators
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
}

/* -------------------------------------------------------------------------- */

export function FeaturedCalculators() {
    return (
        <Section tone="subtle" aria-labelledby="featured-title">
            <Container size="xl">
                <SectionHeader
                    id="featured-title"
                    title="Featured calculators"
                    lead="Everyday tools for dates, tips, pay, pregnancy, home buying and internet speed."
                    action={
                        <Link href="/tools" className="cq-text-action shrink-0">
                            See the full calculator directory
                        </Link>
                    }
                />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredCalculators.map((tool) => (
                        <li key={tool.href}>
                            <CalculatorCard tool={tool} />
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
}

/* -------------------------------------------------------------------------- */

const benefits = [
    {
        icon: "CheckCircle",
        title: "Free, with no account",
        text: `All ${totalCalculators} calculators are free to use, and none of them ask you to sign up.`,
    },
    {
        icon: "BookOpen",
        title: "Methods you can check",
        text: "Calculator pages explain the formula, assumptions and limitations behind the result, so you can see how a number was reached.",
    },
    {
        icon: "Lock",
        title: "Runs in your browser",
        text: "Calculations happen on your device as you type. Results update instantly, without sending your inputs to a CalQuanta server.",
    },
    {
        icon: "Smartphone",
        title: "Works on any device",
        text: "Layouts adapt to phones, tablets and desktops, and every tool can be used with a keyboard.",
    },
];

export function WhyCalQuanta() {
    return (
        <Section aria-labelledby="why-title">
            <Container size="xl">
                <SectionHeader
                    id="why-title"
                    title="Why use CalQuanta?"
                    action={
                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                            <Link href="/about#methodology" className="cq-text-action">
                                How we calculate
                            </Link>
                            <Link href="/about" className="cq-text-action">
                                About CalQuanta
                            </Link>
                        </div>
                    }
                />
                <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit) => (
                        <li key={benefit.title} className="flex flex-col gap-3">
                            <span className="inline-flex size-11 items-center justify-center rounded-cq-md bg-cq-blue-subtle text-cq-blue">
                                <SpriteIcon name={benefit.icon} />
                            </span>
                            <h3 className="text-cq-h3 text-cq-text">{benefit.title}</h3>
                            <p className="text-cq-small text-cq-text-muted">{benefit.text}</p>
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
}

/* -------------------------------------------------------------------------- */

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function LatestGuides() {
    const guides = getLatestGuides(3);
    return (
        <Section tone="subtle" aria-labelledby="guides-title">
            <Container size="xl">
                <SectionHeader
                    id="guides-title"
                    title="Latest guides"
                    lead="Worked examples that walk through a calculation step by step."
                    action={
                        <Link href="/blog" className="cq-text-action shrink-0">
                            Browse all guides
                        </Link>
                    }
                />
                <ul className="grid gap-5 md:grid-cols-3">
                    {guides.map((guide) => (
                        <li key={guide.slug} className="flex flex-col rounded-cq-lg border border-cq-border bg-cq-bg p-5 shadow-cq-xs sm:p-6">
                            <span className="w-fit rounded-cq-sm bg-cq-teal-subtle px-2 py-0.5 text-cq-caption font-semibold text-cq-teal-strong">{guide.category}</span>
                            <h3 className="mt-3 text-cq-h3">
                                <Link href={`/blog/${guide.slug}`} className="cq-focus rounded-cq-sm text-cq-text hover:text-cq-blue hover:underline">
                                    {guide.title}
                                </Link>
                            </h3>
                            <p className="mt-2 line-clamp-3 text-cq-small text-cq-text-muted">{guide.description}</p>
                            <p className="mt-auto pt-4 text-cq-caption text-cq-text-muted">
                                <time dateTime={guide.date}>{dateFormat.format(new Date(`${guide.date}T00:00:00Z`))}</time> · {guide.readTime}
                            </p>
                            {guide.tool && (
                                <Link href={guide.tool.href} className="cq-text-action mt-2 w-fit">
                                    Use the {guide.tool.title}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
}

/* -------------------------------------------------------------------------- */

const faqs = [
    {
        question: "Are CalQuanta calculators free?",
        answer: `Yes. All ${totalCalculators} calculators are free to use, and none of them require an account.`,
    },
    {
        question: "How accurate are the results?",
        answer: "Each calculator applies a standard formula, such as the amortization formula for loan payments or the Mifflin-St Jeor equation for calorie estimates, to the numbers you enter, and its page explains the method and assumptions. Results are estimates for planning: lenders, employers, clinicians and schools may use different rules or more information. For financial, tax, legal or medical decisions, confirm the figures with a qualified professional.",
    },
    {
        question: "Do you store the numbers I enter?",
        answer: "Calculations run in your browser, and CalQuanta has no server that receives your calculator inputs. Bookmarks and items saved in the barcode generator are kept in your own browser. The internet speed test is the exception that uses the network: it measures your connection with Cloudflare's speed test service.",
    },
    {
        question: "Can I download or print my results?",
        answer: "Several finance calculators, including the mortgage, amortization, auto loan, compound interest, credit card payoff, 401(k) and Roth IRA calculators, export a schedule to CSV or PDF, and many calculators include a print button. You can also print any page from your browser.",
    },
    {
        question: "How do I find the right calculator?",
        answer: "Search by task or keyword at the top of this page, or browse a category. Each calculator page also links to related calculators and to guides with worked examples.",
    },
];

export function HomeFAQ() {
    return (
        <Section aria-labelledby="faq-title">
            <Container size="md">
                <h2 id="faq-title" className="cq-section-title">
                    Frequently asked questions
                </h2>
                <p className="cq-section-lead">
                    Using the calculators and interpreting their estimates. See also our{" "}
                    <Link href="/privacy-policy" className="cq-text-action text-cq-body">
                        Privacy Policy
                    </Link>
                    .
                </p>
                <div className="mt-6 border-t border-cq-border">
                    {faqs.map((faq) => (
                        <details key={faq.question} className="content-faq-item group border-b border-cq-border">
                            <summary className="cq-focus flex cursor-pointer list-none items-center justify-between gap-4 rounded-cq-sm py-4 text-cq-body font-semibold text-cq-text [&::-webkit-details-marker]:hidden">
                                {faq.question}
                                <span aria-hidden="true" className="text-cq-h3 font-normal text-cq-blue group-open:rotate-45 transition-transform duration-(--cq-duration-fast)">
                                    +
                                </span>
                            </summary>
                            <p className="pb-5 text-cq-body text-cq-text-muted">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

/* -------------------------------------------------------------------------- */

export function HomeCTA() {
    return (
        <section aria-labelledby="cta-title" className="bg-cq-navy">
            <Container size="lg" className="flex flex-col items-start gap-6 py-14 sm:py-16 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                    <h2 id="cta-title" className="text-cq-h2 text-cq-on-accent">
                        Find the right calculator for your next decision
                    </h2>
                    <p className="mt-2 text-cq-body text-white/85">
                        Browse all {totalCalculators} calculators by category, or read a guide that walks through the calculation step by step.
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/tools"
                        className="inline-flex h-12 items-center rounded-cq-md bg-cq-bg px-6 text-cq-button text-cq-navy outline-none hover:bg-cq-blue-subtle focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Explore all calculators
                    </Link>
                    <Link
                        href="/blog"
                        className="inline-flex h-12 items-center rounded-cq-md border border-white/60 px-6 text-cq-button text-cq-on-accent outline-none hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Read the guides
                    </Link>
                </div>
            </Container>
        </section>
    );
}
