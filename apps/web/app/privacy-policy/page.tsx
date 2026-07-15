import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy | CalQuanta",
    description:
        "Learn how CalQuanta collects, uses, and protects your personal information. Read our Privacy Policy.",
    alternates: {
        canonical: "/privacy-policy",
    },
    openGraph: {
        title: "Privacy Policy - CalQuanta",
        description:
            "We are committed to protecting your privacy. Read our detailed Privacy Policy.",
        type: "website",
        url: "https://www.calquanta.com/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-20">
                <h1 className="text-3xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white tracking-tight">
                    Privacy Policy
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mb-12 font-medium">
                    Last Updated: March 20, 2026
                </p>

                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-12">
                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            1. Commitment to Privacy
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                            At CalQuanta, your privacy is not just a
                            policy—it&apos;s a core engineering principle. We
                            specialize in high-precision tools across finance,
                            health, and technology. Unlike traditional
                            platforms, we prioritize{" "}
                            <strong>edge-side processing</strong>, meaning your
                            calculations often happen entirely within your own
                            browser.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            2. Information We Do NOT Collect
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-4">
                            CalQuanta is designed to be usable without an
                            account. We do not store:
                        </p>
                        <ul className="list-disc pl-6 space-y-3 text-slate-600 dark:text-slate-300 text-lg">
                            <li>
                                <strong>Financial Data:</strong> Any inputs you
                                provide for mortgage or loan calculations.
                            </li>
                            <li>
                                <strong>Health Metrics:</strong> Data points
                                like BMI, weight, or age in health calculators.
                            </li>
                            <li>
                                <strong>User Identity:</strong> We do not
                                require registration, names, or email addresses
                                for tool usage.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            3. Technical Data & Analytics
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-4">
                            To maintain site performance and security, we may
                            collect minimal technical data:
                        </p>
                        <ul className="list-disc pl-6 space-y-3 text-slate-600 dark:text-slate-300 text-lg">
                            <li>IP addresses (anonymized where possible).</li>
                            <li>
                                Browser type and version for compatibility
                                checks.
                            </li>
                            <li>
                                Anonymous usage patterns to improve tool design.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            4. Cookies and Advertising
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-4">
                            We may use cookies to enhance your experience.
                            Third-party partners like Google AdSense may use
                            cookies to serve relevant advertisements based on
                            your visits to CalQuanta and other sites.
                        </p>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                            You can opt out of personalized advertising by
                            visiting your browser settings or referring to our{" "}
                            <Link
                                href="/terms-of-service"
                                className="text-brand hover:underline font-bold"
                            >
                                Terms of Service
                            </Link>{" "}
                            for usage guidelines.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white underline decoration-brand decoration-4 underline-offset-8">
                            5. Data Security
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                            We implement industry-standard security measures to
                            protect the integrity of our platform. Since we do
                            not store your calculation data, there is no
                            centralized database of your personal metrics for
                            hackers to target.
                        </p>
                    </section>

                    <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
                        <h2 className="text-2xl font-black mb-4 text-slate-900 dark:text-white">
                            Contact Our Privacy Team
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mb-6">
                            If you have specific concerns about how your data is
                            handled, we are here to help.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="mailto:privacy@calquanta.com"
                                className="px-6 py-3 bg-brand text-white font-bold rounded-xl text-center"
                            >
                                Email Privacy Team
                            </a>
                            <Link
                                href="/about"
                                className="px-6 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-xl text-center"
                            >
                                Learn More About Us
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
