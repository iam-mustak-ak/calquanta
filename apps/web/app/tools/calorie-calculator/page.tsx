import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { CalorieCalculator } from "@/components/calculators/CalorieCalculator";
import { CalorieCalculatorContent } from "@/components/calculators/CalorieCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/calorie-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/calorie-calculator" title={toolItem?.title ?? "Calculator"} />
                <CalorieCalculator />
                
                <RelatedTools currentPath="/tools/calorie-calculator" />
                <CalorieCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
