import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { GpaCalculator } from "@/components/calculators/GpaCalculator";
import { GpaCalculatorContent } from "@/components/calculators/GpaCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/gpa-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function GpaCalculatorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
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
