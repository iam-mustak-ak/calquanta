import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { RothIraCalculator } from "@/components/calculators/RothIraCalculator";
import { RothIraCalculatorContent } from "@/components/calculators/RothIraCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/roth-ira-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function RothIraCalculatorPage() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/roth-ira-calculator" title={toolItem?.title ?? "Calculator"} />
                <RothIraCalculator />
                <CalculationMethod path="/tools/roth-ira-calculator" />

                <RelatedTools currentPath="/tools/roth-ira-calculator" />

                <RothIraCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
