"use client";

import { cn } from "@workspace/ui/lib/utils";

interface AdsterraBannerProps {
    className?: string;
}

/**
 * Adsterra Banner Ad (320×50)
 * Mobile-friendly small banner — ideal for inline placements.
 */
export function AdsterraBanner({ className }: AdsterraBannerProps) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center my-6 mx-auto w-full",
                className,
            )}
        >
            <div className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 text-center">
                Advertisement
            </div>
            <div className="flex items-center justify-center">
                <iframe
                    src="/ad-banner.html"
                    width="320"
                    height="50"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    title="Advertisement"
                    loading="lazy"
                />
            </div>
        </div>
    );
}
