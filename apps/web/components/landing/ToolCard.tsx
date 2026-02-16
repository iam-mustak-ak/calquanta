import { ChevronRight, LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ToolCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    imageSrc: string;
    imageAlt: string;
    badgeText: string;
    href?: string;
}

export function ToolCard({
    title,
    description,
    icon: Icon,
    imageSrc,
    imageAlt,
    badgeText,
    href = "#",
}: ToolCardProps) {
    return (
        <Link
            href={href}
            className="group flex flex-col bg-white dark:bg-slate-800 border border-[#e7edf3] dark:border-white/5 rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer"
        >
            <div className="h-48 overflow-hidden relative w-full">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="p-6">
                <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center text-brand mb-4">
                    <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0d141b] dark:text-white mb-2">
                    {title}
                </h3>
                <p className="text-[#4c739a] dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {description}
                </p>
                <div className="flex items-center justify-between text-xs font-bold text-brand">
                    <span>{badgeText}</span>
                    <ChevronRight className="w-4 h-4" />
                </div>
            </div>
        </Link>
    );
}
