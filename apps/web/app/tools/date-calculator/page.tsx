import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { DateCalculator } from "@/components/calculators/DateCalculator";
import { DateCalculatorContent } from "@/components/calculators/DateCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/date-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function DateCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Date Calculator",
        description:
            "A precise calendar utility engineered to calculate past or future dates across years, months, weeks, and days while intelligently avoiding irregular leap-year or month-end errors.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/date-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/date-calculator" title={toolItem?.title ?? "Calculator"} />
                <DateCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/date-calculator" />
                </div>
                <DateCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
