import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Calculator, CheckCircle, Globe, Shield, Users } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | CalQuanta",
    description:
        "Learn about CalQuanta's mission to provide professional-grade financial tools for everyone. Meet our team and discover our values.",
    openGraph: {
        title: "About CalQuanta - Empowering Financial Decisions",
        description:
            "We believe financial clarity should be accessible to all. Discover our story and mission.",
        type: "website",
        url: "https://calquanta.com/about",
    },
};

export default function AboutPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative py-20 px-6 overflow-hidden">
                    <div className="absolute inset-0 bg-brand/5 dark:bg-brand/10 -z-10" />
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight">
                            Empowering Your{" "}
                            <span className="text-brand">Financial Future</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
                            CalQuanta is dedicated to simplifying complex
                            financial decisions through accurate,
                            professional-grade calculators and tools accessible
                            to everyone.
                        </p>
                    </div>
                </section>

                {/* Our Mission */}
                <section className="py-20 px-6">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                                Our Mission
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                                We believe that financial literacy is the
                                foundation of a secure future. However, the
                                tools needed to make informed decisions are
                                often expensive, complicated, or hidden behind
                                paywalls.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                                CalQuanta was built to change that. We provide
                                precision-engineered financial calculators that
                                help you plan mortgages, investments, loans, and
                                retirement with confidence—completely free.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <Calculator className="w-10 h-10 text-brand mb-4" />
                                <h3 className="font-bold text-lg mb-2">
                                    Precision
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Mathematically accurate algorithms trusted
                                    by professionals.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <Shield className="w-10 h-10 text-brand mb-4" />
                                <h3 className="font-bold text-lg mb-2">
                                    Privacy
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    No data collection. Your financial data
                                    stays on your device.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <Globe className="w-10 h-10 text-brand mb-4" />
                                <h3 className="font-bold text-lg mb-2">
                                    Accessibility
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Clean, intuitive designs that work on any
                                    device.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <Users className="w-10 h-10 text-brand mb-4" />
                                <h3 className="font-bold text-lg mb-2">
                                    Community
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Built for individuals, families, and
                                    financial planners.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-20 px-6 bg-slate-50 dark:bg-slate-900/50">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-12">
                            Why Choose CalQuanta?
                        </h2>
                        <div className="space-y-6">
                            {[
                                "Completely free to use, forever.",
                                "No registration or account required.",
                                "Instant results with zero lag.",
                                "Mobile-friendly design for planning on the go.",
                                "Regularly updated with the latest tax laws and rates.",
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm"
                                >
                                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                                    <span className="text-lg text-slate-700 dark:text-slate-200 font-medium">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
