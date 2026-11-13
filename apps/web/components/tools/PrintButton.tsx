"use client";

import { Printer } from "@/components/content-icons";

interface PrintButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text?: string;
}

export function PrintButton({
    text = "Print Page",
    className = "",
    ...props
}: PrintButtonProps) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <button
            onClick={handlePrint}
            className={`flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-3 px-4 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer print:hidden ${className}`}
            {...props}
        >
            <Printer className="w-5 h-5" />
            {text}
        </button>
    );
}
