"use client";

import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useRef } from "react";

interface AdsterraBannerProps {
    className?: string;
}

const atOptions = {
    key: "ddcf9a8e2a3b65ea65cee2785d3c572d",
    format: "iframe",
    height: 50,
    width: 320,
    params: {},
};

/**
 * Adsterra Banner Ad (320×50)
 * Mobile-friendly small banner — ideal for inline placements.
 */
export function AdsterraBanner({ className }: AdsterraBannerProps) {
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
                className="flex items-center justify-center min-h-12.5"
                ref={banner}
            />
        </div>
    );
}
