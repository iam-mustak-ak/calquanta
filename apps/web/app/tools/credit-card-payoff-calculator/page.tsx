import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { CreditCardPayoffCalculator } from "@/components/calculators/CreditCardPayoffCalculator";
import { CreditCardPayoffCalculatorContent } from "@/components/calculators/CreditCardPayoffCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/credit-card-payoff-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function CreditCardPayoffCalculatorPage() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/credit-card-payoff-calculator" title={toolItem?.title ?? "Calculator"} />
                <CreditCardPayoffCalculator />
                <CalculationMethod path="/tools/credit-card-payoff-calculator" />

                <RelatedTools currentPath="/tools/credit-card-payoff-calculator" />

                <CreditCardPayoffCalculatorContent />
            </main>

            <Footer />
        </div>
    );
}
