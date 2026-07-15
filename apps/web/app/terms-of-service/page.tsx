import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Service | CalQuanta",
    description:
        "Read CalQuanta's Terms of Service. Understand the rules and regulations for using our financial calculators and tools.",
    alternates: {
        canonical: "/terms-of-service",
    },
    openGraph: {
        title: "Terms of Service - CalQuanta",
        description:
            "Please read our Terms of Service carefully before using our website.",
        type: "website",
        url: "https://www.calquanta.com/terms-of-service",
    },
};

export default function TermsOfServicePage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-20">
                <h1 className="text-3xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white tracking-tight">
                    Terms of Service
                </h1>
                <p
                    className="text-slate-500 dark:text-slate-400 mb-12 font-medium"
                    suppressHydrationWarning
                >
                    Last Updated: March 20, 2026
                </p>

                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-12">
                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            1. Acceptance of Governance
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                            By interacting with the CalQuanta ecosystem, you
                            agree to comply with these Terms of Service. Our
                            platform is a repository of mathematical models and
                            digital tools. If you carry out calculations on our
                            site, you acknowledge that you have read and
                            understood our
                            <Link
                                href="/privacy-policy"
                                className="text-brand hover:underline font-bold"
                            >
                                Privacy Policy
                            </Link>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            2. General Disclaimers (CRITICAL)
                        </h2>
                        <div className="bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 p-6 space-y-4">
                            <h3 className="font-black text-red-900 dark:text-red-400 uppercase text-sm tracking-widest">
                                Notice of Non-Professional Advice
                            </h3>
                            <p className="text-slate-700 dark:text-slate-300 font-medium">
                                CalQuanta provides mathematical tools for
                                informational and educational purposes ONLY. We
                                are a software platform, not a professional
                                consultancy.
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 text-sm">
                                <li>
                                    <strong>Finance:</strong> Tools do not
                                    constitute financial or investment advice.
                                    Consult a certified financial planner.
                                </li>
                                <li>
                                    <strong>Health:</strong> Metrics like BMI or
                                    Calorie targets are based on general
                                    algorithms and do not replace medical advice
                                    from a physician.
                                </li>
                                <li>
                                    <strong>Technology:</strong> Network and
                                    subnet tools are approximations. Verify all
                                    mission-critical configurations with a
                                    network engineer.
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            3. Usage License
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-4">
                            You are granted a non-exclusive license to use our
                            calculators for personal or professional analysis.
                            However, you are strictly prohibited from:
                        </p>
                        <ul className="list-disc pl-6 space-y-3 text-slate-600 dark:text-slate-300 text-lg">
                            <li>
                                Scraping or mass-extracting data from our
                                engines via automated means.
                            </li>
                            <li>
                                Attempting to reverse engineer CalQuanta&apos;s
                                proprietary calculation logic.
                            </li>
                            <li>
                                Redistributing our tools for commercial gain
                                without explicit written consent.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            4. Limitation of Liability
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                            In no event shall CalQuanta, its contributors, or
                            its parent entity be liable for any damages
                            (including, without limitation, financial loss,
                            health complications, or data loss) arising out of
                            the use or inability to use the tools provided on
                            this portal. Users assume 100% of the risk
                            associated with the accuracy of their results.
                        </p>
                    </section>

                    <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white">
                            Legal & Compliance
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 text-lg mb-6 leading-relaxed">
                            These terms are governed by the laws of the State of
                            California. We reserve the right to modify these
                            terms at any time. Continued use of the platform
                            constitutes acceptance of the updated terms.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/privacy-policy"
                                className="px-6 py-3 bg-brand text-white font-bold rounded-xl text-center"
                            >
                                View Privacy Policy
                            </Link>
                            <Link
                                href="/about"
                                className="px-6 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-xl text-center"
                            >
                                About CalQuanta
                            </Link>
                        </div>
                    </section>
                </div>
            </main>
            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>
            <Footer />
        </div>
    );
}
