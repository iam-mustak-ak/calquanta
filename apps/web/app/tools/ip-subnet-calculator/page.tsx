import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { IpSubnetCalculator } from "@/components/calculators/IpSubnetCalculator";
import { IpSubnetCalculatorContent } from "@/components/calculators/IpSubnetCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/ip-subnet-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function IpSubnetCalculatorPage() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/ip-subnet-calculator" title={toolItem?.title ?? "Calculator"} />
                <IpSubnetCalculator />
                <CalculationMethod path="/tools/ip-subnet-calculator" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <RelatedTools currentPath="/tools/ip-subnet-calculator" />
                </div>

                <IpSubnetCalculatorContent />
            </main>
            
            <Footer />
        </div>
    );
}
