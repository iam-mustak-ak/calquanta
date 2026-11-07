import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { DayOfWeekCalculator } from "@/components/calculators/DayOfWeekCalculator";
import { DayOfWeekCalculatorContent } from "@/components/calculators/DayOfWeekCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/day-of-week-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function DayOfWeekCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Day of the Week Calculator",
        description:
            "An analytical utility that ingests numerical calendar strings and deduces the resulting weekday, week of the year, and leap-year attributes.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/day-of-week-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/day-of-week-calculator" title={toolItem?.title ?? "Calculator"} />
                <DayOfWeekCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/day-of-week-calculator" />
                </div>
                <DayOfWeekCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
