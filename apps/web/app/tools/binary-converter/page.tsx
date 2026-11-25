import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { BinaryConverter } from "@/components/calculators/BinaryConverter";
import { BinaryConverterContent } from "@/components/calculators/BinaryConverterContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/binary-converter"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    return (
        <div className="cq-page">
            <script dangerouslySetInnerHTML={{ __html: JSON.stringify(generateToolPageJsonLd(toolItem)) }} type="application/ld+json" />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/binary-converter" title={toolItem?.title ?? "Calculator"} />
                <BinaryConverter />
                <CalculationMethod path="/tools/binary-converter" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    
                    <RelatedTools currentPath="/tools/binary-converter" />
                </div>
                <BinaryConverterContent />
            </main>

            <Footer />
        </div>
    );
}
