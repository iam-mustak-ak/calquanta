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
    const html = `
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }</style>
    </head>
    <body>
        <script>
            atOptions = {
                'key' : '33d68281181f7392ecf1cc155a698ff1',
                'format' : 'iframe',
                'height' : 90,
                'width' : 728,
                'params' : {}
            };
        </script>
        <script type="text/javascript" src="https://www.highperformanceformat.com/33d68281181f7392ecf1cc155a698ff1/invoke.js"></script>
    </body>
</html>
`;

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
                    srcDoc={html}
                    width="728"
                    height="90"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    title="Advertisement"
                />
            </div>
        </div>
    );
}
