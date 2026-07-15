"use client";

import { cn } from "@workspace/ui/lib/utils";
import { AdsterraBanner } from "./AdsterraBanner";
import { AdsterraLeaderboard } from "./AdsterraLeaderboard";

interface AdsterraResponsiveProps {
    className?: string;
}

/**
 * Responsive Adsterra Ad — shows 728×90 leaderboard on desktop,
 * 320×50 banner on mobile. Uses CSS to toggle visibility.
 */
export function AdsterraResponsive({ className }: AdsterraResponsiveProps) {
    return (
        <div className={cn("w-full", className)}>
            {/* Desktop: 728×90 leaderboard */}
            <div className="hidden md:block">
                <AdsterraLeaderboard />
            </div>
            {/* Mobile: 320×50 banner */}
            <div className="block md:hidden">
                <AdsterraBanner />
            </div>
        </div>
    );
}
