"use client";

import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useRef } from "react";

interface AdsterraLeaderboardProps {
    className?: string;
}

const atOptions = {
    key: "33d68281181f7392ecf1cc155a698ff1",
    format: "iframe",
    height: 90,
    width: 728,
    params: {},
};

/**
 * Adsterra Leaderboard Ad (728×90)
 * Desktop-friendly leaderboard — ideal for between-section placements.
 */
export function AdsterraLeaderboard({ className }: AdsterraLeaderboardProps) {
    const banner = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (banner.current && !banner.current.firstChild) {
            const conf = document.createElement("script");
            const script = document.createElement("script");
            script.type = "text/javascript";
            script.src = `//www.highperformanceformat.com/${atOptions.key}/invoke.js`;
            conf.innerHTML = `atOptions = ${JSON.stringify(atOptions)}`;

            banner.current.append(conf);
            banner.current.append(script);
        }
    }, [banner]);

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
            <div
                className="flex items-center justify-center min-h-22.5"
                ref={banner}
            />
        </div>
    );
}
