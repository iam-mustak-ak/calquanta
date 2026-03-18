"use client";

import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ToolCard } from "@/components/tools/ToolCard";
import { useBookmarks } from "@/context/BookmarksContext";
import { toolsData } from "@/data/tools";
import { Bookmark, SearchX } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BookmarksPage() {
    const { bookmarks } = useBookmarks();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    const bookmarkedTools = toolsData.filter((tool) =>
        bookmarks.includes(tool.href),
    );

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
                <header className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white flex items-center gap-4">
                        <Bookmark className="w-10 h-10 text-yellow-500" />
                        My Bookmarks
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-4 text-lg max-w-2xl font-medium">
                        Quickly access your most frequently used calculators and
                        tools. Your bookmarks are saved securely in your
                        browser.
                    </p>
                </header>

                {!mounted ? (
                    <div className="h-64 flex items-center justify-center">
                        <div className="animate-pulse flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
                            <p className="text-slate-500 font-medium">
                                Loading bookmarks...
                            </p>
                        </div>
                    </div>
                ) : bookmarkedTools.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {bookmarkedTools.map((tool) => (
                            <ToolCard key={tool.title} {...tool} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-16 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                            <SearchX className="w-10 h-10 text-slate-400" />
                        </div>
                        <h2 className="text-2xl font-bold mb-3">
                            No Bookmarks Yet
                        </h2>
                        <p className="text-slate-500 max-w-md mb-8">
                            You haven&apos;t saved any tools to your bookmarks.
                            Browse our collection and click the star icon on any
                            tool to add it here.
                        </p>
                        <Link
                            href="/tools"
                            className="px-6 py-3 bg-brand text-white font-bold rounded-xl hover:bg-brand/90 transition-colors shadow-lg shadow-brand/20"
                        >
                            Browse All Tools
                        </Link>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
