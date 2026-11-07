import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { TemperatureCalculator } from "@/components/calculators/TemperatureCalculator";
import { TemperatureCalculatorContent } from "@/components/calculators/TemperatureCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/temperature-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function TemperatureCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/temperature-calculator" title={toolItem?.title ?? "Calculator"} />
                <TemperatureCalculator />

                <RelatedTools currentPath="/tools/temperature-calculator" />

                <TemperatureCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
