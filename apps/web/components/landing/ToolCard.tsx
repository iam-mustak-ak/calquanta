"use client";

import type { ComponentType } from "react";
import { ChevronRight, Star } from "@/components/content-icons";
import Link from "next/link";
import { useBookmarks } from "@/context/BookmarksContext";

interface ToolCardProps {
    title: string;
    description: string;
    icon: ComponentType<{ className?: string }>;
    badgeText: string;
    href: string;
}

export function ToolCard({
    title,
    description,
    icon: Icon,
    badgeText,
    href,
}: ToolCardProps) {
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const active = isBookmarked(href);

    return (
        <Link
            href={href}
            className="group flex flex-col h-full bg-white dark:bg-slate-800 border border-[#e7edf3] dark:border-white/5 rounded-2xl overflow-hidden hover:shadow-xl hover:border-brand/30 transition-all duration-300 relative"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-brand to-brand/60" />
            
            <div 
                role="button"
                tabIndex={0}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleBookmark(href);
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleBookmark(href);
                    }
                }}
                className={`absolute top-6 right-6 z-10 p-2 -m-2 transition-colors ${
                    active ? "text-yellow-500 hover:text-yellow-600" : "text-slate-300 dark:text-slate-600 hover:text-yellow-400"
                }`}
            >
                <Star className={`w-5 h-5 ${active ? "fill-yellow-500" : ""}`} />
            </div>

            <div className="p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 bg-brand/10 dark:bg-brand/20 rounded-xl flex items-center justify-center text-brand">
                        <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                        {badgeText}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0d141b] dark:text-white mb-3 group-hover:text-brand transition-colors">
                    {title}
                </h3>

                <p className="text-[#4c739a] dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                    {description}
                </p>

                <div className="flex items-center text-sm font-bold text-brand mt-auto group-hover:translate-x-1 transition-transform">
                    Try Calculator <ChevronRight className="w-4 h-4 ml-1" />
                </div>
            </div>
        </Link>
    );
}
