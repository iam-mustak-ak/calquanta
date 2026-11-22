"use client";

import { ArrowRight } from "@/components/content-icons";
import { toolsData } from "@/data/tools";
import Link from "next/link";
import { ToolCard } from "./ToolCard";

// Ordered by Google Search Console clicks and impressions, then by search demand for newer tools.
const FEATURED: { href: string; badge: string }[] = [
    { href: "/tools/date-calculator", badge: "MOST USED" },
    { href: "/tools/tip-calculator", badge: "POPULAR" },
    { href: "/tools/days-until-calculator", badge: "NEW" },
    { href: "/tools/pregnancy-due-date-calculator", badge: "NEW" },
    { href: "/tools/percentage-calculator", badge: "NEW" },
    { href: "/tools/hours-calculator", badge: "NEW" },
    { href: "/tools/mortgage-calculator", badge: "FINANCE" },
    { href: "/tools/home-affordability-calculator", badge: "NEW" },
    { href: "/tools/internet-speed-test", badge: "NEW" },
];

export function PopularTools() {
    const tools = FEATURED.flatMap(({ href, badge }) => {
        const tool = toolsData.find((entry) => entry.href === href);
        return tool ? [{ ...tool, badge }] : [];
    });

    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="flex items-end justify-between mb-12">
                <div className="max-w-lg">
                    <h2 className="text-3xl font-black text-[#0d141b] dark:text-white mb-4">
                        Popular Calculators
                    </h2>
                    <p className="text-[#4c739a] dark:text-slate-400">
                        The tools people use most, plus our newest calculators for dates, pregnancy, work hours and home buying.
                    </p>
                </div>
                <Link
                    className="hidden sm:flex items-center gap-2 text-brand font-bold hover:underline group"
                    href="/tools"
                >
                    View All Tools
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tools.map((tool) => (
                    <ToolCard
                        key={tool.href}
                        title={tool.title}
                        description={tool.description}
                        icon={tool.icon}
                        badgeText={tool.badge}
                        href={tool.href}
                    />
                ))}
            </div>
            <Link className="mt-8 flex sm:hidden items-center gap-2 text-brand font-bold hover:underline" href="/tools">
                View All Tools <ArrowRight className="w-5 h-5" />
            </Link>
        </section>
    );
}
