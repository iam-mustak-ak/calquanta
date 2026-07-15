import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ArrowLeft, Compass, FileQuestion } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "404 - Page Not Found | CalQuanta",
    description: "The page you are looking for does not exist on CalQuanta.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function NotFound() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 flex items-center justify-center py-20 px-6">
                <div className="max-w-md w-full text-center space-y-8 relative">
                    {/* Background Decorative Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand/10 dark:bg-brand/5 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative space-y-6">
                        {/* Styled Icon Container */}
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand/10 dark:bg-brand/20 text-brand mb-2 animate-bounce">
                            <FileQuestion className="w-10 h-10" />
                        </div>

                        {/* Big 404 Text */}
                        <h1 className="text-8xl font-black tracking-tight bg-linear-to-r from-brand to-blue-500 bg-clip-text text-transparent select-none">
                            404
                        </h1>

                        <div className="space-y-3">
                            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                                Page Not Found
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                                The path you requested does not exist or may
                                have been moved. Let&apos;s get you back on
                                track.
                            </p>
                        </div>

                        {/* Interactive CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <Link
                                href="/"
                                className="flex items-center justify-center gap-2 bg-brand text-white py-3 px-6 rounded-xl font-bold hover:bg-brand/90 transition-all shadow-lg hover:shadow-brand/20 hover:-translate-y-0.5"
                            >
                                <ArrowLeft className="w-4 h-4" /> Go Back Home
                            </Link>
                            <Link
                                href="/tools"
                                className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 py-3 px-6 rounded-xl font-bold hover:border-brand/40 hover:text-brand transition-all hover:-translate-y-0.5"
                            >
                                <Compass className="w-4 h-4" /> Browse
                                Calculators
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <div className="max-w-4xl mx-auto px-6">
                <AdsterraResponsive />
            </div>

            <Footer />
        </div>
    );
}
