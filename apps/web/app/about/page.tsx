import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Calculator, CheckCircle, Globe, Shield, Users } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about CalQuanta's mission to provide professional-grade financial tools for everyone. Meet our team and discover our values.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About CalQuanta - Empowering Financial Decisions",
        description:
            "We believe financial clarity should be accessible to all. Discover our story and mission.",
        type: "website",
        url: "https://www.calquanta.com/about",
    },
};

export default function AboutPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative py-24 px-6 overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-b from-brand/10 to-transparent -z-10" />
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-black mb-8 text-slate-900 dark:text-white tracking-tight leading-tight">
                            Precision Tools for{" "}
                            <span className="text-brand">Every Dimension</span>{" "}
                            of Life
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium">
                            CalQuanta is a premier digital laboratory dedicated
                            to simplifying complex calculations. From
                            high-stakes financial planning to daily health
                            tracking, we provide the precision-grade tools you
                            need to move forward with certainty.
                        </p>
                        <div className="mt-10">
                            <Link
                                href="/tools"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-brand text-white font-black rounded-2xl shadow-xl shadow-brand/20 hover:scale-105 transition-all text-lg"
                            >
                                Explore the Directory
                                <Calculator className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Our Mission */}
                <section className="py-24 px-6">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="inline-block px-4 py-1.5 bg-brand/5 dark:bg-brand/10 rounded-full border border-brand/10">
                                <span className="text-xs font-black uppercase tracking-widest text-brand">
                                    The Mission
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                                Breaking the Barrier to <br />
                                <span className="text-brand">
                                    Professional-Grade Intelligence
                                </span>
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium">
                                We believe that everyone should have access to
                                the same analytical power as the experts.
                                Whether you&apos;re calculating{" "}
                                <Link
                                    href="/tools?sector=finance"
                                    className="text-brand hover:underline"
                                >
                                    mortgage interest
                                </Link>
                                , tracking{" "}
                                <Link
                                    href="/tools?sector=health"
                                    className="text-brand hover:underline"
                                >
                                    basal metabolic rates
                                </Link>
                                , or managing complex{" "}
                                <Link
                                    href="/tools?sector=tech"
                                    className="text-brand hover:underline"
                                >
                                    network subnets
                                </Link>
                                , the barriers of cost and complexity
                                shouldn&apos;t stand in your way.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium">
                                CalQuanta was engineered to be the web&apos;s
                                most trusted open-access calculator
                                hub—completely free, 100% ad-free, and obsessively
                                accurate.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-slate-900 p-8 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:border-brand/30 group">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Calculator className="w-6 h-6 text-blue-600" />
                                </div>
                                <h3 className="font-black text-xl mb-2">
                                    Precision
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                    Mathematically vetted logic and engines
                                    designed for absolute accuracy.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-900 p-8 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:border-brand/30 group">
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Shield className="w-6 h-6 text-purple-600" />
                                </div>
                                <h3 className="font-black text-xl mb-2">
                                    Privacy
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                    Your data never leaves your device. We
                                    prioritize edge-side processing.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-900 p-8 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:border-brand/30 group">
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Globe className="w-6 h-6 text-green-600" />
                                </div>
                                <h3 className="font-black text-xl mb-2">
                                    Open Source
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                    Completely free to use with no hidden
                                    paywalls or registration locks.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-900 p-8 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:border-brand/30 group">
                                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Users className="w-6 h-6 text-orange-600" />
                                </div>
                                <h3 className="font-black text-xl mb-2">
                                    Intuitive
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                    World-class UI/UX that makes even the most
                                    complex tools a joy to use.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
                                The CalQuanta Advantage
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">
                                Understand the assumptions behind your results.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                "Industry-standard algorithms across all sectors.",
                                "Zero registration required for any functionality.",
                                "Client-side processing for maximum privacy.",
                                "Fully responsive design for mobile planning.",
                                "Visible assumptions and links to supporting guidance.",
                                "Open-access hub for community knowledge.",
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow"
                                >
                                    <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                    </div>
                                    <span className="text-base text-slate-700 dark:text-slate-200 font-bold">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section id="methodology" className="max-w-4xl mx-auto px-6 py-16 space-y-6 scroll-mt-24">
                    <h2 className="text-3xl font-bold">How our calculators and guides work</h2>
                    <p>
                        CalQuanta provides interactive calculation tools and educational guides.
                        Results depend on the values you enter and the assumptions shown beside each tool.
                        For example, loan estimates use a fixed interest rate and monthly payments;
                        investment projections assume a constant return, not a forecast of market performance.
                    </p>
                    <p>
                        Tax figures are specific to the year displayed. Salary estimates simplify state and local taxes,
                        and do not model every credit, deduction, or payroll rule. State mortgage defaults are illustrative
                        inputs, not current market surveys. Replace them with lender quotes, tax bills, and insurance estimates.
                        Health tools provide general estimates and do not establish an individual diagnosis.
                    </p>
                    <h3 className="text-xl font-semibold">Sources and publication dates</h3>
                    <p>
                        Guides identify the CalQuanta team as publisher and show publication dates.
                        A separate update date appears when an article receives a substantive revision.
                        Financial references include the <a className="text-brand underline" href="https://www.irs.gov/publications/p505">IRS tax guidance</a>,
                        {" "}<a className="text-brand underline" href="https://www.ssa.gov/oact/cola/cbb.html">Social Security wage limits</a>,
                        and <a className="text-brand underline" href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">CFPB mortgage guidance</a>.
                        Check the linked source and the tool&apos;s assumptions before using a result for a financial decision.
                    </p>
                </section>
            </main>
            <Footer />
        </div>
    );
}
