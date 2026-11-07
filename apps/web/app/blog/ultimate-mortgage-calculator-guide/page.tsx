import { ArticleDetails } from "@/components/tools/ArticleDetails";
import { getArticleDates } from "@/data/seo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import {
    AlertCircle,
    Building2,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Home,
    Info,
    Landmark,
    LineChart,
    Percent,
    PieChart,
    Scale,
    ShieldCheck,
    Wallet,
    Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "The Ultimate Mortgage Planning Guide | Master Your Home Finance",
    description:
        "Master the math of home ownership. Learn how PITI, PMI, and amortization impact your monthly payment. Use our guide to plan your path to a mortgage-free life.",
    keywords: [
        "mortgage calculator guide",
        "home buying finance guide",
        "PITI explained",
        "mortgage amortization math",
        "how to calculate mortgage payment",
        "PMI insurance guide",
        "down payment impact house",
        "15 vs 30 year mortgage math",
    ],
    alternates: {
        canonical: "/blog/ultimate-mortgage-calculator-guide",
    },
    openGraph: {
        title: "Master Your Mortgage: The Ultimate Home Finance Guide | CalQuanta",
        description:
            "A home is your largest investment. Don't guess the numbers. Master the mathematics of PITI and equity growth with our comprehensive roadmap.",
        type: "article",
        url: "https://www.calquanta.com/blog/ultimate-mortgage-calculator-guide",
    },
};

export default function MortgageBlog() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline:
            "The Ultimate Guide to Mortgages: Mastering PITI, Amortization, and Equity",
        description:
            "A comprehensive analysis of mortgage financing, exploring principal, interest, taxes, insurance, and long-term equity building strategies.",
        author: {
            "@type": "Organization",
            name: "CalQuanta Real Estate Lab",
        },
        ...getArticleDates("ultimate-mortgage-calculator-guide"),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.calquanta.com/blog/ultimate-mortgage-calculator-guide",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col text-left">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                
                <article className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                    {/* Hero Section */}
                    <header className="mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold mb-6 uppercase tracking-wider">
                            <Home className="w-4 h-4" /> Real Estate Strategy
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter text-balance">
                            The Math of{" "}
                            <span className="text-blue-500">Ownership</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-medium">
                            A home is likely the largest financial transaction
                            of your life. Understanding the components of your
                            monthly payment is the difference between a secure
                            investment and a financial burden.
                        </p>
                    </header>

                    {/* Blog Content */}
                    <div className="prose prose-lg dark:prose-invert mx-auto max-w-none">
                        <section className="space-y-6">
                            <p className="lead border-l-4 border-blue-500 pl-6 italic font-medium text-slate-600 dark:text-slate-400">
                                &quot;Your mortgage is not just a monthly bill;
                                it is a mathematical tug-of-war between the
                                bank&apos;s interest and your growing
                                equity.&quot;
                            </p>
                            <p>
                                When people talk about their mortgage, they
                                often focus solely on the interest rate. But for
                                the homeowner, the &quot;Total Monthly
                                Payment&quot; is the only number that impacts
                                the bottom line. This number is composed of
                                moving parts that change based on your location,
                                your down payment, and even your credit score.
                            </p>
                            <p>
                                At CalQuanta, we believe that transparency leads
                                to better decisions. Our
                                <Link
                                    href="/tools/mortgage-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Industrial-Strength Mortgage Calculator
                                </Link>
                                provides a complete breakdown of PITI so you can
                                plan for the hidden costs of ownership before
                                you sign the contract. In this guide, we will
                                analyze the four pillars of a payment, the
                                dynamics of amortization, and the strategies for
                                building equity faster.
                            </p>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Building2 className="text-blue-500 w-8 h-8" />{" "}
                                1. The Anatomy of PITI
                            </h2>
                            <p>
                                Most homeowners don&apos;t just write a check
                                for their loan; they contribute to an{" "}
                                <strong>Escrow Account</strong>. This means your
                                monthly payment is actually a bundle of four
                                distinct costs, known as PITI.
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 my-10">
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl group hover:border-blue-500/30 transition-all">
                                    <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                                        <Wallet className="text-blue-500" />{" "}
                                        Principal
                                    </h3>
                                    <p className="text-sm opacity-70">
                                        The money that actually goes toward
                                        owning your home. This reduces your loan
                                        balance and increases your equity.
                                    </p>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl group hover:border-blue-500/30 transition-all">
                                    <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                                        <Percent className="text-amber-500" />{" "}
                                        Interest
                                    </h3>
                                    <p className="text-sm opacity-70">
                                        The rent you pay to the bank to use
                                        their money. In the early years, this is
                                        the largest portion of your payment.
                                    </p>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl group hover:border-blue-500/30 transition-all">
                                    <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                                        <Landmark className="text-emerald-500" />{" "}
                                        Taxes
                                    </h3>
                                    <p className="text-sm opacity-70">
                                        Property taxes collected by your local
                                        government. These vary wildly by zip
                                        code and can increase over time.
                                    </p>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl group hover:border-blue-500/30 transition-all">
                                    <h3 className="text-xl font-black mb-2 flex items-center gap-2">
                                        <ShieldCheck className="text-rose-500" />{" "}
                                        Insurance
                                    </h3>
                                    <p className="text-sm opacity-70">
                                        Includes Homeowners Insurance and, if
                                        your down payment is less than 20%,
                                        Private Mortgage Insurance (PMI).
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Calendar className="text-blue-500 w-8 h-8" />{" "}
                                2. Amortization: The Math of Wealth
                            </h2>
                            <p>
                                Mortgages are &quot;front-loaded.&quot; Because
                                the interest is calculated on the remaining
                                balance, you pay significantly more interest in
                                Month 1 than you do in Month 360.
                            </p>
                            <p>
                                This process is called{" "}
                                <strong>Amortization</strong>. For a deeper look
                                at the month-by-month breakdown, see our guide
                                on
                                <Link
                                    href="/blog/understanding-amortization-schedules-guide"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Understanding Amortization Schedules
                                </Link>
                                . Using our calculator, you can visualize the
                                exact moment your principal payment becomes
                                larger than your interest payment—the
                                &quot;Tipping Point&quot; of equity.
                            </p>
                            <div className="bg-slate-900 text-white p-10 rounded-4xl my-10 border border-blue-500/30 font-sans">
                                <h4 className="text-indigo-400 font-black uppercase tracking-widest text-xs mb-4 text-center">
                                    Standard 30-Year Breakdown
                                </h4>
                                <div className="flex flex-col md:flex-row justify-around gap-10 items-center">
                                    <div className="text-center">
                                        <div className="text-xs opacity-50 mb-1">
                                            Early Years
                                        </div>
                                        <div className="text-2xl font-black text-rose-500">
                                            ~80% Interest
                                        </div>
                                        <div className="text-xs opacity-40">
                                            20% Principal
                                        </div>
                                    </div>
                                    <div className="hidden md:block w-px h-16 bg-white/10"></div>
                                    <div className="text-center">
                                        <div className="text-xs opacity-50 mb-1">
                                            Final Years
                                        </div>
                                        <div className="text-2xl font-black text-emerald-500">
                                            ~95% Principal
                                        </div>
                                        <div className="text-xs opacity-40">
                                            5% Interest
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <ShieldCheck className="text-blue-500 w-8 h-8" />{" "}
                                3. The Down Payment & PMI Trap
                            </h2>
                            <p>
                                The &quot;20% Rule&quot; isn&apos;t just about
                                tradition; it&apos;s about mathematics. Buying a
                                home with less than 20% down triggers{" "}
                                <strong>
                                    Private Mortgage Insurance (PMI)
                                </strong>
                                .
                            </p>
                            <p>
                                PMI doesn&apos;t protect <u>you</u>; it protects
                                the lender if you default. It is an added cost
                                that provides zero equity return. By using the
                                <Link
                                    href="/tools/mortgage-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Down Payment Slider
                                </Link>
                                , you can see exactly how much money you
                                &quot;throw away&quot; each month by not hitting
                                the 20% threshold.
                            </p>
                            <div className="p-8 bg-amber-500/5 border-l-4 border-amber-500 rounded-r-4xl">
                                <h4 className="font-bold flex items-center gap-2 mb-2">
                                    <AlertCircle className="text-amber-500 w-5 h-5" />{" "}
                                    The PMI Removal Strategy
                                </h4>
                                <p className="text-sm leading-relaxed">
                                    If you can&apos;t afford 20% now, track your
                                    equity closely. In most cases, you can
                                    request to have PMI removed once your
                                    loan-to-value (LTV) ratio hits 80%. This is
                                    an instant reduction in your monthly housing
                                    cost.
                                </p>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Scale className="text-blue-500 w-8 h-8" /> 4.
                                15-Year vs. 30-Year: The Cost of Time
                            </h2>
                            <p>
                                Choosing your loan term is the most impactful
                                decision you will make in home finance.
                            </p>
                            <div className="grid md:grid-cols-2 gap-8 my-10 font-sans">
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <Zap className="text-emerald-500" /> The
                                        15-Year Term
                                    </h4>
                                    <ul className="text-sm space-y-3 opacity-70">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />{" "}
                                            Significantly lower interest rates
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />{" "}
                                            Save $100k+ in interest over time
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />{" "}
                                            Higher monthly payment requires more
                                            cash flow
                                        </li>
                                    </ul>
                                </div>
                                <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl">
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <PieChart className="text-blue-500" />{" "}
                                        The 30-Year Term
                                    </h4>
                                    <ul className="text-sm space-y-3 opacity-70">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />{" "}
                                            Maximum monthly flexibility
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />{" "}
                                            Easier to qualify for a larger home
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />{" "}
                                            Massive total interest cost over
                                            decades
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8 border-t border-slate-200 dark:border-slate-800 pt-16">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                <Info className="text-blue-500 w-8 h-8" /> 5.
                                The &quot;28% Rule&quot; of Affordability
                            </h2>
                            <p>
                                Lenders use various ratios to determine your
                                eligibility, but the most common is the **28/36
                                Rule**.
                            </p>
                            <p>
                                This suggests that your total PITI payment
                                should not exceed **28%** of your gross monthly
                                income, and your total debt obligations
                                (including car loans and credit cards) should
                                not exceed 36%. If you are above these ratios,
                                you are &quot;House Poor,&quot; and any minor
                                emergency could derail your finances.
                            </p>
                            <p>
                                Use our
                                <Link
                                    href="/blog/ultimate-emergency-fund-calculator-guide"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    Emergency Fund Guide
                                </Link>
                                to ensure you have a 6-month buffer before
                                taking on a mortgage. Home ownership often comes
                                with &quot;surprise&quot; costs like roof
                                repairs or HVAC failures that aren&apos;t
                                covered by your monthly PITI.
                            </p>
                        </section>

                        <section className="mt-16 bg-slate-900 text-white rounded-4xl p-10 relative overflow-hidden group border border-blue-500/20 shadow-2xl shadow-blue-500/10">
                            <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-transparent pointer-events-none"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                <div className="flex-1 text-left">
                                    <h2 className="text-3xl font-black mb-6">
                                        Quantify Your Dream Home
                                    </h2>
                                    <p className="text-lg opacity-80 mb-8 leading-relaxed">
                                        Don&apos;t wait for the bank to tell you
                                        what you can afford. Use the CalQuanta
                                        Mortgage Lab to run scenarios and build
                                        your path to ownership.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/tools/mortgage-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-500 hover:bg-white hover:text-blue-500 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-blue-500/20 text-sm md:text-base"
                                        >
                                            Check My Payment{" "}
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="/tools/finance-calculator"
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all active:scale-95 border border-white/10 text-sm md:text-base"
                                        >
                                            Loan Analysis{" "}
                                            <LineChart className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="shrink-0 hidden lg:block">
                                    <div className="w-48 h-48 rounded-full border-4 border-blue-500/20 flex items-center justify-center p-6 bg-slate-800/50 backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-700">
                                        <Home className="w-20 h-20 text-blue-500" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-16 space-y-8 pb-10 text-left">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                                Conclusion: Control the Contract
                            </h2>
                            <p>
                                A mortgage is more than a loan; it is a
                                long-term engineering project for your personal
                                wealth. By mastering the variables—Down Payment,
                                Interest Rate, and Tax Escrow—you move from
                                being a &quot;debtor&quot; to being an
                                &quot;owner.&quot;
                            </p>
                            <p>
                                Start by modeling your current city&apos;s
                                property taxes and your target down payment. Use
                                the
                                <Link
                                    href="/tools/mortgage-calculator"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Mortgage Engine
                                </Link>
                                to see the real cost of your next move.
                            </p>
                            <p>
                                Explore more tactical finance guides on the
                                <Link
                                    href="/blog"
                                    className="text-brand font-bold hover:underline mx-1"
                                >
                                    CalQuanta Blog
                                </Link>
                                . We help you quantify everything that matters.
                            </p>
                        </section>
                    </div>

                    {/* Footer / Author */}
                    <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800 text-left">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-blue-500 to-cyan-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 tracking-tighter font-black text-3xl shrink-0">
                                CQ
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 dark:text-white text-lg">
                                    Written by CalQuanta Real Estate Lab
                                </h4>
                                <p className="text-slate-500 max-w-sm">
                                    Specilizing in mortgage mathematics, equity
                                    optimization, and residential investment
                                    analysis.
                                </p>
                            </div>
                        </div>
                    </footer>
                <ArticleDetails slug="ultimate-mortgage-calculator-guide" />
                    </article>
                
            </main>
            <Footer />
        </div>
    );
}
