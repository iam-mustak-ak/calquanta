import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { BarcodeGenerator } from "@/components/calculators/BarcodeGenerator";
import { BarcodeGeneratorContent } from "@/components/calculators/BarcodeGeneratorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/barcode-generator"));

export const metadata = getBaseSeoTags(toolItem);

export default function BarcodeGeneratorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/barcode-generator" title={toolItem?.title ?? "Calculator"} />
                <BarcodeGenerator />

                <RelatedTools currentPath="/tools/barcode-generator" />

                <BarcodeGeneratorContent />
            </main>

            <Footer />
        </div>
    );
}
