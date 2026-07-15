import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { blogPosts } from "@/data/posts";
import { ArrowRight, Clock, User } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Financial Insights & Guides | CalQuanta Blog",
    description:
        "Expert financial advice, calculator guides, and money management strategies to help you reach your financial goals.",
    alternates: {
        canonical: "/blog",
    },
    openGraph: {
        title: "CalQuanta Blog - Financial Wisdom for Everyone",
        description:
            "Read our latest articles on personal finance, investment strategies, and how to use our tools to build wealth.",
        url: "https://www.calquanta.com/blog",
        type: "website",
    },
};

export default function BlogIndex() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans text-slate-900 dark:text-slate-100">
            <Header />
            <main className="flex-1">
                <div className="max-w-4xl mx-auto px-6 pt-8"><AdsterraResponsive /></div>
                {/* Hero Section */}
                <section className="bg-brand/5 dark:bg-brand/10 border-b border-brand/10">
                    <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                        <h1 className="text-4xl md:text-5xl font-black mb-6">
                            Financial{" "}
                            <span className="text-brand">Insights</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                            Practical guides and strategies to help you make
                            smarter financial decisions with our calculators.
                        </p>
                    </div>
                </section>

                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>

                {/* Blog Grid */}
                <section className="max-w-6xl mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-brand/5 hover:border-brand/30 transition-all duration-300"
                            >
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex items-center gap-3 text-sm text-slate-500 mb-4">
                                        <span className="bg-brand/10 text-brand px-3 py-1 rounded-full font-semibold text-xs">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {post.readTime}
                                        </div>
                                    </div>

                                    <h2 className="text-2xl font-bold mb-3 group-hover:text-brand transition-colors line-clamp-2">
                                        {post.title}
                                    </h2>

                                    <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 leading-relaxed flex-1">
                                        {post.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800 mt-auto">
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <User className="w-4 h-4" />
                                            {post.author}
                                        </div>
                                        <span className="flex items-center gap-1 text-brand font-bold text-sm group-hover:gap-2 transition-all">
                                            Read Article{" "}
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {blogPosts.length === 0 && (
                        <div className="text-center py-20 text-slate-500">
                            <p className="text-lg">
                                No articles found. Check back soon!
                            </p>
                        </div>
                    )}
                </section>

                <div className="max-w-4xl mx-auto px-6">
                    <AdsterraResponsive />
                </div>
            </main>
            <Footer />
        </div>
    );
}
