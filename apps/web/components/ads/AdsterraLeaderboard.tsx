"use client";

import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useRef } from "react";

interface AdsterraLeaderboardProps {
    className?: string;
}

/**
 * Adsterra Leaderboard Ad (728×90)
 * Desktop-friendly leaderboard — ideal for between-section placements.
 */
export function AdsterraLeaderboard({ className }: AdsterraLeaderboardProps) {
    const adRef = useRef<HTMLDivElement>(null);
    const loaded = useRef(false);

    useEffect(() => {
        if (loaded.current || !adRef.current) return;
        loaded.current = true;

        const configScript = document.createElement("script");
        configScript.type = "text/javascript";
        configScript.text = `
            atOptions = {
                'key' : '33d68281181f7392ecf1cc155a698ff1',
                'format' : 'iframe',
                'height' : 90,
                'width' : 728,
                'params' : {}
            };
        `;
        adRef.current.appendChild(configScript);

        const invokeScript = document.createElement("script");
        invokeScript.type = "text/javascript";
        invokeScript.src =
            "https://www.highperformanceformat.com/33d68281181f7392ecf1cc155a698ff1/invoke.js";
        adRef.current.appendChild(invokeScript);
    }, []);

    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center my-6 mx-auto",
                className,
            )}
        >
            <div className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 text-center">
                Advertisement
            </div>
            <div
                ref={adRef}
                className="flex items-center justify-center min-h-22.5"
            />
        </div>
    );
}
