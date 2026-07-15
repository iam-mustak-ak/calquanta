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
                'key' : 'ddcf9a8e2a3b65ea65cee2785d3c572d',
                'format' : 'iframe',
                'height' : 50,
                'width' : 320,
                'params' : {}
            };
        </script>
        <script type="text/javascript" src="https://www.highperformanceformat.com/ddcf9a8e2a3b65ea65cee2785d3c572d/invoke.js"></script>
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
                    width="320"
                    height="50"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    title="Advertisement"
                />
            </div>
        </div>
    );
}
