import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { TimeCalculator } from "@/components/calculators/TimeCalculator";
import { TimeCalculatorContent } from "@/components/calculators/TimeCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/time-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function TimeCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Time Calculator",
        description:
            "A precise utility engineered to measure time duration, subtract hours and minutes, and calculate absolute time drift.",
        applicationCategory: "Utility",
        operatingSystem: "All",
        url: "https://www.calquanta.com/tools/time-calculator",
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/time-calculator" title={toolItem?.title ?? "Calculator"} />
                <TimeCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/time-calculator" />
                </div>

                <TimeCalculatorContent />
            </main>
            
            <Footer />
        </div>
    );
}
