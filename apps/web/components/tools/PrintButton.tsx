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
            type="button"
            className={`cq-tool-action justify-center print:hidden ${className}`}
            {...props}
        >
            <Printer className="w-4 h-4" />
            {text}
        </button>
    );
}
