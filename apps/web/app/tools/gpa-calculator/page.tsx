import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { GpaCalculator } from "@/components/calculators/GpaCalculator";
import { GpaCalculatorContent } from "@/components/calculators/GpaCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/gpa-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function GpaCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "GPA Calculator",
        description:
            "Calculate weighted cumulative GPA from multiple courses with support for 4.0, 4.33, and percentage grading scales.",
        url: "https://www.calquanta.com/tools/gpa-calculator",
        applicationCategory: "EducationApplication",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/gpa-calculator" title={toolItem?.title ?? "Calculator"} />
                <GpaCalculator />

                <RelatedTools currentPath="/tools/gpa-calculator" />

                <GpaCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
