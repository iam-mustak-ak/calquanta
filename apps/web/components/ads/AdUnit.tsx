import { cn } from "@workspace/ui/lib/utils";

interface AdUnitProps {
    className?: string;
    slot?: string;
    layout?: "horizontal" | "vertical" | "square";
    label?: string;
}

export function AdUnit({
    className,
    slot = "auto",
    layout = "horizontal",
    label = "Advertisement",
}: AdUnitProps) {
    // In the future, replace this with actual AdSense code
    // The sizes here are just placeholders for common ad formats
    const dimensions = {
        horizontal: "w-full h-[90px] min-h-[90px]", // Leaderboard
        vertical: "w-[300px] h-[600px]", // Skyscraper
        square: "w-[300px] h-[250px]", // Medium Rectangle
    };

    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center my-8 mx-auto",
                className,
            )}
        >
            <div className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 self-start w-full text-center">
                {label}
            </div>
            <div
                className={cn(
                    "bg-slate-100 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700/50 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm font-medium",
                    dimensions[layout] || dimensions.horizontal,
                )}
            >
                Ad Space ({slot})
            </div>
        </div>
    );
}
