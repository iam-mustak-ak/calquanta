import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    Anchor,
    Award,
    ChevronRight,
    Coins,
    GanttChartSquare,
    Heart,
    Info,
    Library,
    LineChart,
    Lock,
    ShieldCheck,
    Target,
    Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Guide to Federal Estate Tax | Legacy & Estate Planning",
    description:
        "Understand the Federal Estate Tax (the 'Death Tax'). Learn about 2026 exemptions, the marital deduction, and strategies to protect your family legacy from 40% tax rates.",
    keywords: [
        "estate tax calculator guide",
        "how much is federal estate tax",
        "estate tax exemption 2026",
        "unlimited marital deduction explained",
        "gross estate calculation",
        "legacy planning strategies",
        "state estate tax vs federal",
        "how to avoid estate tax",
    ],
    alternates: {
        canonical: "/blog/ultimate-estate-tax-calculator-guide",
    },
    openGraph: {
        title: "Protect Your Legacy: The Ultimate Estate Tax Planning Guide | CalQuanta",
        description:
            "Your life's work shouldn't be consumed by taxes. Master the mathematics of estate planning and learn how to pass more to your heirs.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-estate-tax-calculator-guide",
    },
};

export default function EstateTaxBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Guide to Federal Estate Tax: Protecting Your Legacy and Heirs",
        description:
            "A deep-dive into the Federal Estate Tax, exemption thresholds, valuation methods, and legal strategies for multi-generational wealth preservation.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Wealth Management Team",
        },
        datePublished: "2026-02-20",
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-estate-tax-calculator-guide",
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
                    {/* Hero Section */}
                    <header className="mb-12 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Award className="w-4 h-4" /> Legacy Preservation
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            The Math of{" "}
                            <span className="text-amber-500">
                                Generational Wealth
                            </span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
                            Your life&apos;s work is more than just a balance
                            sheet. It is a legacy. Learn the mathematical
                            strategies used to protect your estate from the 40%
                            federal tax bracket.
                        </p>
                    </header>

                    {/* Blog Content */}
                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-amber-500 pl-6 italic font-medium">
                                &quot;In this world, nothing is certain except
                                death and taxes. But in the world of
                                high-net-worth planning, the *timing* and
                                *structure* of those taxes are anything but
                                certain.&quot;
                            </p>
                            <p>
                                The Federal Estate Tax, often colloquially
                                called the &quot;Death Tax,&quot; is a levy on
                                your right to transfer property at your death.
                                For those who have successfully built
                                significant businesses, real estate portfolios,
                                or investment funds, it can be the single
                                largest liability your family will ever face.
                            </p>
                            <p>
                                At CalQuanta, we believe that transparency is
                                the best defense. Our
                                <Link
                                    href="/tools/estate-tax-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Federal Estate Tax Calculator
                                </Link>
                                is an industrial-strength simulation tool
                                designed to help you estimate your &quot;Gross
                                Estate&quot; and visualize potential tax
                                exposure. In this guide, we will break down the
                                2026 exemption limits, explore the power of the
                                marital deduction, and analyze the gifting
                                strategies that keep wealth in the family.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Library className="text-amber-500 w-8 h-8" />{" "}
                                1. The Gross Estate: Beyond the Bank Balance
                            </h2>
                            <p>
                                The IRS doesn&apos;t just look at the cash in
                                your checking account. The &quot;Gross
                                Estate&quot; is an accounting of the **Fair
                                Market Value (FMV)** of everything you have an
                                interest in at the time of your passing.
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 my-10">
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <GanttChartSquare className="text-amber-500" />{" "}
                                        Hard Assets
                                    </h4>
                                    <ul className="text-sm opacity-70 space-y-2">
                                        <li>
                                            • Primary residences and vacation
                                            homes
                                        </li>
                                        <li>
                                            • Commercial real estate and land
                                        </li>
                                        <li>
                                            • Business partnerships and LLC
                                            interests
                                        </li>
                                        <li>
                                            • Valuable collections (Art, Classic
                                            Cars, Jewelry)
                                        </li>
                                    </ul>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <Coins className="text-blue-500" />{" "}
                                        Financial Interests
                                    </h4>
                                    <ul className="text-sm opacity-70 space-y-2">
                                        <li>
                                            • Brokerage accounts and
                                            crypto-assets
                                        </li>
                                        <li>
                                            • Retirement accounts (IRAs, 401ks)
                                        </li>
                                        <li>
                                            • Life insurance proceeds (if owned
                                            by deceased)
                                        </li>
                                        <li>• Revocable trust assets</li>
                                    </ul>
                                </div>
                            </div>
                            <p className="text-sm border-l-4 border-amber-500 pl-4 py-2 bg-amber-500/5 text-slate-600 dark:text-slate-400">
                                <strong>STRATEGY TIP:</strong> Many people are
                                surprised to find that life insurance is part of
                                their taxable estate. By moving policies into an{" "}
                                <strong>
                                    ILIT (Irrevocable Life Insurance Trust)
                                </strong>
                                , you can essentially &quot;remove&quot; that
                                value from the IRS&apos;s reach.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Anchor className="text-amber-500 w-8 h-8" /> 2.
                                The Exemption Wall: Why 99% Pay $0
                            </h2>
                            <p>
                                While the 40% tax rate sounds terrifying, the
                                vast majority of Americans will never pay a dime
                                in federal estate tax. This is due to the
                                **Unified Credit**, or the lifetime exemption
                                amount.
                            </p>
                            <div className="bg-slate-900 text-white p-10 rounded-4xl my-10 border border-amber-500/30">
                                <div className="flex flex-col md:flex-row gap-10 items-center justify-around text-center">
                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase tracking-widest opacity-50 font-bold">
                                            Single Person (2026)
                                        </h4>
                                        <div className="text-3xl font-black text-amber-500">
                                            $13,610,000
                                        </div>
                                        <p className="text-xs opacity-60">
                                            Threshold for initial tax exposure
                                        </p>
                                    </div>
                                    <div className="hidden md:block w-px h-16 bg-white/10"></div>
                                    <div className="space-y-2">
                                        <h4 className="text-xs uppercase tracking-widest opacity-50 font-bold">
                                            Married Couple (Combined)
                                        </h4>
                                        <div className="text-3xl font-black text-amber-500">
                                            $27,220,000
                                        </div>
                                        <p className="text-xs opacity-60">
                                            Via Portability (DSUE)
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p>
                                **Important Note on &quot;The Sunset&quot;:**
                                Without Congressional action, these historically
                                high limits are scheduled to expire at the end
                                of 2027—potentially dropping the exemption back
                                down to roughly <strong>$7 million</strong>. If
                                your net worth is in the &quot;danger zone&quot;
                                ($5-$15M), use our
                                <Link
                                    href="/tools/estate-tax-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    estate simulation tool
                                </Link>
                                to see how your liability changes under
                                different legislative scenarios.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Heart className="text-amber-500 w-8 h-8" /> 3.
                                The Unlimited Marital Deduction
                            </h2>
                            <p>
                                One of the most powerful tools in American tax
                                law is the ability to transfer an unlimited
                                amount of assets to a U.S. citizen spouse upon
                                death—completely tax-free.
                            </p>
                            <p>
                                While this provides immediate relief, it is
                                often a **deferral** rather than an elimination
                                of tax. When the second spouse passes away, the
                                entire combined estate is assessed. This is
                                where &quot;Portability&quot; comes into play.
                                By filing a Form 706 for the first deceased
                                spouse, the survivor can &quot;inherit&quot; the
                                deceased spouse&apos;s unused exemption,
                                effectively doubling their protection.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <ShieldCheck className="text-amber-500 w-8 h-8" />{" "}
                                4. Strategy: Chipping Away at the Estate
                            </h2>
                            <p>
                                High-net-worth planning is about controlled
                                &quot;estate leakage.&quot; The goal is to move
                                assets out of your taxable estate now, while you
                                are alive, so they don&apos;t count toward the
                                tax later.
                            </p>
                            <div className="grid md:grid-cols-2 gap-8 my-10">
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-2 flex items-center gap-2">
                                        <Zap className="text-amber-500" />{" "}
                                        Annual Gifting
                                    </h4>
                                    <p className="text-sm opacity-70">
                                        In 2026, you can give **$18,000** to as
                                        many people as you want without it
                                        counting toward your lifetime limit. A
                                        married couple could give $36,000 to
                                        each child and grandchild every year,
                                        removing millions from the taxable
                                        estate over a decade.
                                    </p>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-2 flex items-center gap-2">
                                        <Target className="text-blue-500" />{" "}
                                        Direct Education/Medical
                                    </h4>
                                    <p className="text-sm opacity-70">
                                        Payments made directly to a school for
                                        tuition or to a hospital for medical
                                        care of another person are **completely
                                        exempt** and have no dollar limit. This
                                        is a superior way to fund a
                                        grandchild&apos;s medical school without
                                        increasing your tax bill.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Info className="text-amber-500 w-8 h-8" /> 5.
                                The &quot;State Tax Tripwire&quot;
                            </h2>
                            <p>
                                Even if you fall safely under the $13.61 million
                                federal limit, you may still owe **State Estate
                                Tax**.
                            </p>
                            <p>
                                States like Oregon, Massachusetts, and
                                Washington have exemption limits far lower than
                                the federal government—sometimes as low as **$1
                                million**. If you own a home in a high-tax state
                                and have a modest retirement account, your heirs
                                might be forced to sell the family home just to
                                pay the state tax bill.
                            </p>
                            <p>
                                Use our
                                <Link
                                    href="/tools/mortgage-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Mortgage/Housing Tool
                                </Link>
                                to value your primary assets and see if your
                                state&apos;s unique rules might trigger a
                                &quot;liquidity crisis&quot; for your heirs.
                            </p>
                        </section>

                        <section className="mt-16 bg-slate-900 text-white rounded-4xl p-10 relative overflow-hidden group border border-amber-500/20 shadow-2xl shadow-amber-500/10">
                            <div className="absolute inset-0 bg-linear-to-br from-amber-500/10 to-transparent pointer-events-none"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                <div className="flex-1">
                                    <h2 className="text-3xl font-black mb-6">
                                        Build Your Family Fortress
                                    </h2>
                                    <p className="text-lg opacity-80 mb-8 leading-relaxed">
                                        Wealth preservation is a marathon, not a
                                        sprint. Start your legacy planning today
                                        with a comprehensive assessment of your
                                        tax exposure.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/estate-tax-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-white hover:text-amber-500 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-amber-500/20"
                                        >
                                            Estimate My Tax{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools/roth-ira-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all active:scale-95 border border-white/10"
                                        >
                                            Retirement Planning{" "}
                                            <LineChart className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="shrink-0 hidden lg:block">
                                    <div className="w-48 h-48 rounded-full border-4 border-amber-500/20 flex items-center justify-center p-6 bg-slate-800/50 backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-700">
                                        <Lock className="w-20 h-20 text-amber-500" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8 pb-10">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                                Conclusion: Control Your Impact
                            </h2>
                            <p>
                                The goal of estate planning isn&apos;t just to
                                dodge taxes; it&apos;s to ensure that the value
                                you created during your life is allocated
                                according to your values—not the
                                government&apos;s. Whether that means supporting
                                your children, funding a local charity, or
                                preserving a family business, the math is the
                                foundation of the plan.
                            </p>
                            <p>
                                Start by quantifying your assets. Use the
                                <Link
                                    href="/tools/estate-tax-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Wealth Lab
                                </Link>
                                to run your numbers, and then consult with a
                                qualified estate attorney to build your specific
                                legal strategy.
                            </p>
                            <p>
                                Want to learn more about wealth preservation and
                                growth? Explore the
                                <Link
                                    href="/blog"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Blog
                                </Link>
                                for deep dives into
                                <Link
                                    href="/blog/ultimate-compound-interest-guide"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    the power of compounding
                                </Link>
                                and beyond.
                            </p>
                        </section>
                    </div>

                    {/* Footer / Author */}
                    <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-amber-500 to-orange-700 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 tracking-tighter font-black text-3xl">
                                CQ
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white text-lg">
                                    Written by CalQuanta Wealth Preservation
                                    Team
                                </h4>
                                <p className="text-slate-500 max-w-sm">
                                    Analyzing the intersection of generational
                                    wealth, tax compliance, and legal strategy.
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
