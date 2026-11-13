"use client";

import { useBookmarks } from "@/context/BookmarksContext";
import type { ComponentType } from "react";
import { ArrowRight, Star } from "@/components/content-icons";
import Link from "next/link";

interface ToolCardProps {
    title: string;
    description: string;
    icon: ComponentType<{ className?: string }>;
    category: string;
    href: string;
    rating?: boolean;
}

export function ToolCard({
    title,
    description,
    icon: Icon,
    category,
    href,
}: ToolCardProps) {
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const active = isBookmarked(href);

    return (
        <div className="group bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/5 transition-all relative">
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleBookmark(href);
                }}
                title={active ? "Remove Bookmark" : "Bookmark Tool"}
                className={`absolute top-4 right-4 transition-colors z-10 ${
                    active
                        ? "text-yellow-500 hover:text-yellow-600"
                        : "text-slate-300 hover:text-yellow-400"
                }`}
            >
                <Star
                    className={`w-5 h-5 ${active ? "fill-yellow-500" : ""}`}
                />
            </button>
            <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center text-brand mb-4">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 group-hover:text-brand transition-colors">
                {title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">
                {description}
            </p>
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                    {category}
                </span>
                <Link
                    className="text-sm font-bold text-brand flex items-center gap-1 group/btn"
                    href={href}
                >
                    <span className="sr-only">Open {title}</span>
                    <span aria-hidden="true">Open Tool</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
