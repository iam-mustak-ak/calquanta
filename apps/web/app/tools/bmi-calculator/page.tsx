import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { BmiCalculator } from "@/components/calculators/BmiCalculator";
import { BmiCalculatorContent } from "@/components/calculators/BmiCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/bmi-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/bmi-calculator" title={toolItem?.title ?? "Calculator"} />
                <BmiCalculator />
                <CalculationMethod path="/tools/bmi-calculator" />
                
                <RelatedTools currentPath="/tools/bmi-calculator" />
                <BmiCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
