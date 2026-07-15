"use client";

import { cn } from "@workspace/ui/lib/utils";

interface AdsterraLeaderboardProps {
    className?: string;
}

/**
 * Adsterra Leaderboard Ad (728×90)
 * Desktop-friendly leaderboard — ideal for between-section placements.
 */
export function AdsterraLeaderboard({ className }: AdsterraLeaderboardProps) {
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
                    src="/ad-leaderboard.html"
                    width="728"
                    height="90"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    title="Advertisement"
                    loading="lazy"
                />
            </div>
        </div>
    );
}
