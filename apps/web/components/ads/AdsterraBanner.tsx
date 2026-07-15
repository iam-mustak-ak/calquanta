"use client";

import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useRef } from "react";

interface AdsterraBannerProps {
    className?: string;
}

/**
 * Adsterra Banner Ad (320×50)
 * Mobile-friendly small banner — ideal for inline placements.
 */
export function AdsterraBanner({ className }: AdsterraBannerProps) {
    const adRef = useRef<HTMLDivElement>(null);
    const loaded = useRef(false);

    useEffect(() => {
        if (loaded.current || !adRef.current) return;
        loaded.current = true;

        const configScript = document.createElement("script");
        configScript.type = "text/javascript";
        configScript.text = `
            atOptions = {
                'key' : 'ddcf9a8e2a3b65ea65cee2785d3c572d',
                'format' : 'iframe',
                'height' : 50,
                'width' : 320,
                'params' : {}
            };
        `;
        adRef.current.appendChild(configScript);

        const invokeScript = document.createElement("script");
        invokeScript.type = "text/javascript";
        invokeScript.src =
            "https://www.highperformanceformat.com/ddcf9a8e2a3b65ea65cee2785d3c572d/invoke.js";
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
                className="flex items-center justify-center min-h-12.5"
            />
        </div>
    );
}
