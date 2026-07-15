import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    Calculator,
    ChevronRight,
    DollarSign,
    Heart,
    Receipt,
    TrendingUp,
    Users,
    Utensils,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Tip Calculator Guide: How Much Should You Tip?",
    description:
        "Learn tipping etiquette across all service industries, the math behind gratuity, how to split bills fairly, and why tipping culture matters for service workers.",
    keywords: [
        "tip calculator guide",
        "how much to tip",
        "tipping etiquette",
        "restaurant tip percentage",
        "bill splitter guide",
        "gratuity calculator",
        "tipping customs",
        "how to split the bill",
    ],
    alternates: {
        canonical: "/blog/ultimate-tip-calculator-guide",
    },
    openGraph: {
        title: "The Ultimate Tip Calculator Guide | CalQuanta",
        description:
            "Master tipping etiquette for every occasion — restaurants, hotels, rideshares, and more. Plus the math to split bills fairly every time.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-tip-calculator-guide",
    },
};

export default function TipCalculatorBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Tip Calculator Guide: How Much Should You Tip?",
        description:
            "A comprehensive guide to tipping etiquette, gratuity math, and fair bill splitting for every service situation.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Finance Team",
        },
        datePublished: "2026-03-19",
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-tip-calculator-guide",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <div className="max-w-4xl mx-auto px-6 pt-8"><AdsterraResponsive /></div>
                <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                    {/* Hero */}
                    <header className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Utensils className="w-4 h-4" /> Dining & Personal
                            Finance
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            The Art of the{" "}
                            <span className="text-amber-500">Perfect Tip</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Tipping is more than a percentage — it&apos;s an
                            economic pillar for millions of service workers.
                            Here&apos;s everything you need to tip confidently
                            in any situation.
                        </p>
                    </header>

                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        {/* Intro */}
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-amber-500 pl-6 italic">
                                &quot;A tip is not a bonus for exceptional
                                service — for most service workers, it is the
                                majority of their income.&quot;
                            </p>
                            <p>
                                Few social interactions carry as much unspoken
                                anxiety as calculating a tip at the end of a
                                meal. Do you tip on the pre-tax total? What if
                                the service was slow? What&apos;s fair when you
                                split the bill with six friends? Our{" "}
                                <Link
                                    href="/tools/tip-calculator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Tip Calculator
                                </Link>{" "}
                                handles the math in seconds, but understanding
                                the &quot;why&quot; behind tipping culture will
                                make you a more confident and generous guest.
                            </p>
                        </section>

                        {/* Section 1 */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <DollarSign className="text-amber-500 w-8 h-8" />{" "}
                                1. The Economics Behind Tipping
                            </h2>
                            <p>
                                In the United States, the federal minimum wage
                                for tipped employees is{" "}
                                <strong>$2.13 per hour</strong> — a number
                                unchanged since 1991. Employers legally pay this
                                sub-minimum wage because tips are expected to
                                close the gap. When you tip 20%, you are not
                                rewarding extra effort; you are completing the
                                worker&apos;s compensation package.
                            </p>
                            <p>
                                This tipped wage model is unique to the US and a
                                few other countries. In Japan and Australia,
                                tipping is rare or even considered rude because
                                service wages are built into menu prices.
                                Understanding this context is key to tipping
                                appropriately when you travel internationally.
                            </p>
                            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-2xl p-8 my-10">
                                <h3 className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-4">
                                    💡 The Math at a Glance
                                </h3>
                                <p className="text-sm">
                                    On a <strong>$60 dinner bill</strong>:
                                </p>
                                <div className="grid grid-cols-3 gap-4 mt-4 text-center text-sm">
                                    {[
                                        {
                                            pct: "15%",
                                            amount: "$9.00",
                                            label: "Acceptable",
                                            color: "text-slate-600",
                                        },
                                        {
                                            pct: "18%",
                                            amount: "$10.80",
                                            label: "Standard",
                                            color: "text-brand",
                                        },
                                        {
                                            pct: "20%",
                                            amount: "$12.00",
                                            label: "Generous",
                                            color: "text-green-600",
                                        },
                                    ].map((row) => (
                                        <div
                                            key={row.pct}
                                            className="bg-white dark:bg-slate-800 rounded-xl p-4"
                                        >
                                            <div
                                                className={`text-2xl font-black ${row.color}`}
                                            >
                                                {row.pct}
                                            </div>
                                            <div className="font-bold mt-1">
                                                {row.amount}
                                            </div>
                                            <div className="text-xs text-slate-400 mt-1">
                                                {row.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-slate-500 mt-4">
                                    Use our{" "}
                                    <Link
                                        href="/tools/tip-calculator"
                                        className="text-brand font-bold hover:underline"
                                    >
                                        Tip Calculator
                                    </Link>{" "}
                                    to compute any amount instantly.
                                </p>
                            </div>
                        </section>

                        {/* Section 2 — Tipping guide by sector */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Receipt className="text-amber-500 w-8 h-8" />{" "}
                                2. Tipping Rates by Service Industry
                            </h2>
                            <p>
                                Not all service encounters follow the same
                                rules. Here is a quick-reference guide built
                                from current industry standards:
                            </p>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 dark:bg-slate-800">
                                            <th className="text-left p-3 rounded-tl-xl font-bold">
                                                Service
                                            </th>
                                            <th className="text-center p-3 font-bold">
                                                Minimum
                                            </th>
                                            <th className="text-center p-3 font-bold">
                                                Standard
                                            </th>
                                            <th className="text-center p-3 rounded-tr-xl font-bold">
                                                Generous
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            {
                                                s: "Sit-down Restaurant",
                                                min: "15%",
                                                std: "18–20%",
                                                gen: "25%+",
                                            },
                                            {
                                                s: "Buffet / Counter Service",
                                                min: "0–5%",
                                                std: "10%",
                                                gen: "15%",
                                            },
                                            {
                                                s: "Bar / Bartender",
                                                min: "$1/drink",
                                                std: "15–18%",
                                                gen: "20%",
                                            },
                                            {
                                                s: "Food Delivery",
                                                min: "10%",
                                                std: "15–20%",
                                                gen: "20%+",
                                            },
                                            {
                                                s: "Hair / Beauty Salon",
                                                min: "15%",
                                                std: "20%",
                                                gen: "25%",
                                            },
                                            {
                                                s: "Rideshare / Taxi",
                                                min: "10%",
                                                std: "15%",
                                                gen: "20%",
                                            },
                                            {
                                                s: "Hotel Housekeeping",
                                                min: "$2/night",
                                                std: "$5/night",
                                                gen: "$10/night",
                                            },
                                            {
                                                s: "Hotel Bellhop",
                                                min: "$1/bag",
                                                std: "$2/bag",
                                                gen: "$5/bag",
                                            },
                                        ].map((row, i) => (
                                            <tr
                                                key={i}
                                                className="border-b border-slate-100 dark:border-slate-800"
                                            >
                                                <td className="p-3 font-medium">
                                                    {row.s}
                                                </td>
                                                <td className="p-3 text-center text-slate-500">
                                                    {row.min}
                                                </td>
                                                <td className="p-3 text-center font-bold text-brand">
                                                    {row.std}
                                                </td>
                                                <td className="p-3 text-center text-green-600 font-bold">
                                                    {row.gen}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Section 3 — Splitting bills */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Users className="text-amber-500 w-8 h-8" /> 3.
                                The Fair Way to Split the Bill
                            </h2>
                            <p>
                                Group dinners are where tip anxiety reaches its
                                peak. There are two schools of thought:
                            </p>
                            <div className="grid md:grid-cols-2 gap-6 my-8">
                                <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                                    <h3 className="font-bold text-lg mb-3">
                                        ✂️ Split Equally
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Divide the total (bill + tip) equally
                                        among guests. Simple, fast, and avoids
                                        awkward itemization. Best for
                                        well-established friend groups.
                                    </p>
                                </div>
                                <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                                    <h3 className="font-bold text-lg mb-3">
                                        🧾 Pay What You Ordered
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Each person pays for their own items
                                        plus an equal share of the tip. Fairer
                                        when people ordered vastly different
                                        amounts — use a tip calculator.
                                    </p>
                                </div>
                            </div>
                            <p>
                                Our{" "}
                                <Link
                                    href="/tools/tip-calculator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Tip & Bill Splitter
                                </Link>{" "}
                                handles both scenarios. Enter the number of
                                people and it will instantly calculate each
                                person&apos;s share of the tip and total bill.
                                This also helps you budget the true cost of
                                dining out — a habit that pairs well with
                                tracking your overall spending using our{" "}
                                <Link
                                    href="/tools/emergency-fund-calculator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    Emergency Fund Calculator
                                </Link>
                                .
                            </p>
                        </section>

                        {/* Section 4 — Psychology */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Heart className="text-amber-500 w-8 h-8" /> 4.
                                The Psychology of Generosity
                            </h2>
                            <p>
                                Research from Cornell University&apos;s Center
                                for Hospitality Research found that generosity
                                in tipping is remarkably consistent —
                                it&apos;s not strongly correlated with quality
                                of service, but rather with the tipper&apos;s
                                own financial confidence and empathy toward
                                workers.
                            </p>
                            <p>
                                People who understand the financial realities of
                                service work tip more consistently well. It
                                also turns out that tipping more makes{" "}
                                <em>you</em> feel better — generosity is one of
                                the few expenditures that reliably increases
                                subjective well-being.
                            </p>
                            <p>
                                From a budgeting standpoint, rounding your tip
                                up to the nearest dollar or always tipping 20%
                                simplifies your mental accounting. If you eat
                                out regularly, this is a known, predictable
                                expense — a reason to build it into your monthly
                                budget alongside a robust{" "}
                                <Link
                                    href="/tools/inflation-calculator"
                                    className="text-brand font-bold hover:underline"
                                >
                                    inflation-aware savings plan
                                </Link>
                                .
                            </p>
                        </section>

                        {/* Section 5 — Tips for tip avoiders */}
                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Calculator className="text-amber-500 w-8 h-8" />{" "}
                                5. Quick Mental Math Shortcuts
                            </h2>
                            <p>
                                No phone handy? These mental math shortcuts work
                                for any bill size:
                            </p>
                            <div className="space-y-4">
                                {[
                                    {
                                        title: "10% — The Anchor",
                                        desc: 'Move the decimal point one place left. On a $84 bill, 10% = $8.40. Double it for 20% or add half for 15%.',
                                        color: "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800",
                                    },
                                    {
                                        title: "20% — Double the Tax",
                                        desc: "In most US states, sales tax is 8–10%. Double whatever tax you see on the receipt for a quick 20% tip. No math needed.",
                                        color: "bg-brand/5 dark:bg-brand/10 border-brand/20",
                                    },
                                    {
                                        title: "15% — Split the Difference",
                                        desc: "Find 10%, then find 5% (half of 10%), and add them together. On a $60 bill: $6 + $3 = $9.",
                                        color: "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800",
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className={`flex gap-4 p-6 rounded-2xl border ${item.color}`}
                                    >
                                        <div className="shrink-0 w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-600 font-black text-lg">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h4 className="font-bold mb-1">
                                                {item.title}
                                            </h4>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* CTA */}
                        <section className="mt-16 bg-slate-900 text-white rounded-3xl p-10 relative overflow-hidden border border-amber-500/20 shadow-2xl shadow-amber-500/10">
                            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-transparent pointer-events-none" />
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1">
                                    <h2 className="text-3xl font-black mb-4">
                                        Calculate the Perfect Tip
                                    </h2>
                                    <p className="text-lg opacity-80 mb-6 leading-relaxed">
                                        Split with friends, pick your
                                        percentage, and get the exact amount per
                                        person — instantly.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/tip-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-amber-500/20"
                                        >
                                            Open Tip Calculator{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools/inflation-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all active:scale-95 border border-white/10"
                                        >
                                            Track Inflation{" "}
                                            <TrendingUp className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="hidden lg:flex w-40 h-40 rounded-full border-4 border-amber-500/30 items-center justify-center">
                                    <Utensils className="w-16 h-16 text-amber-500" />
                                </div>
                            </div>
                        </section>

                        {/* Conclusion */}
                        <section className="mt-16 space-y-6 pb-10">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                                Conclusion: Tip with Confidence
                            </h2>
                            <p>
                                Tipping well is one of the simplest forms of
                                everyday generosity. Now that you understand the
                                economics, the etiquette standards by industry,
                                and the mental math shortcuts, you never need to
                                feel unsure at the end of a meal again.
                            </p>
                            <p>
                                For more guides on managing your money wisely,
                                explore the{" "}
                                <Link
                                    href="/blog"
                                    className="text-brand font-bold hover:underline"
                                >
                                    CalQuanta Blog
                                </Link>{" "}
                                or try our full suite of{" "}
                                <Link
                                    href="/tools"
                                    className="text-brand font-bold hover:underline"
                                >
                                    financial calculators
                                </Link>
                                .
                            </p>
                        </section>
                    </div>

                    {/* Author */}
                    <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                                <Utensils className="w-10 h-10" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white text-lg">
                                    Written by CalQuanta Finance Team
                                </h4>
                                <p className="text-slate-500 max-w-sm">
                                    Making everyday financial decisions simpler
                                    with data and clear guides.
                                </p>
                            </div>
                        </div>
                    </footer>
                </article>
                <div className="max-w-4xl mx-auto px-6 pb-8"><AdsterraResponsive /></div>
            </main>
            <Footer />
        </div>
    );
}
