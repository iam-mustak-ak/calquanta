import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { IdealWeightCalculator } from "@/components/calculators/IdealWeightCalculator";
import { IdealWeightCalculatorContent } from "@/components/calculators/IdealWeightCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/ideal-weight-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSecureJsonLdSchema(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/ideal-weight-calculator" title={toolItem?.title ?? "Calculator"} />
                <IdealWeightCalculator />
                
                <RelatedTools currentPath="/tools/ideal-weight-calculator" />
                <IdealWeightCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
