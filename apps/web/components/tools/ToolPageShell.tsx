import type { ReactNode } from "react";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { generateToolPageJsonLd, getBaseSeoTags } from "@/data/seo";
import { toolsData } from "@/data/tools";

export interface ToolFaq {
    question: string;
    answer: string;
}

export function toolMetadata(path: string) {
    return getBaseSeoTags(toolsData.find((entry) => entry.href === path));
}

/**
 * Standard layout for a tool page: JSON-LD, breadcrumbs (with the #calculator anchor),
 * the interactive tool, explanatory content, an FAQ and related tools.
 */
export function ToolPageShell({
    path,
    title,
    tool,
    children,
    faqs = [],
    faqHeading,
}: {
    path: string;
    title: string;
    tool: ReactNode;
    children?: ReactNode;
    faqs?: ToolFaq[];
    faqHeading?: string;
}) {
    const toolItem = toolsData.find((entry) => entry.href === path);
    return (
        <div className="cq-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path={path} title={title} />
                {tool}
                <section className="cq-content">
                    {children}
                    {faqs.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="cq-heading">{faqHeading ?? `${title} FAQ`}</h2>
                            <div className="space-y-3">
                                {faqs.map((faq) => (
                                    <details key={faq.question} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                        <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{faq.question}</summary>
                                        <p className="mt-2">{faq.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    )}
                </section>
                <RelatedTools currentPath={path} />
            </main>
            <Footer />
        </div>
    );
}

export function ContentBlock({ heading, children }: { heading: string; children: ReactNode }) {
    return (
        <div className="space-y-4">
            <h2 className="cq-heading">{heading}</h2>
            {children}
        </div>
    );
}

export function SimpleTable({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                        {headers.map((header) => (
                            <th key={header} scope="col" className="py-2 pr-4 font-semibold">{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={String(row[0])} className="border-b border-slate-100 dark:border-slate-900">
                            {row.map((cell, index) => (
                                <td key={index} className="py-2 pr-4">{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
