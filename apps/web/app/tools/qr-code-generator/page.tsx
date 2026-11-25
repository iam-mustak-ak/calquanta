import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { QrCodeGenerator } from "@/components/calculators/QrCodeGenerator";
import { QrCodeGeneratorContent } from "@/components/calculators/QrCodeGeneratorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/qr-code-generator"));

export const metadata = getBaseSeoTags(toolItem);

export default function QrCodeGeneratorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/qr-code-generator" title={toolItem?.title ?? "Calculator"} />
                <QrCodeGenerator />
                <CalculationMethod path="/tools/qr-code-generator" />

                <RelatedTools currentPath="/tools/qr-code-generator" />

                <QrCodeGeneratorContent />
            </main>

            <Footer />
        </div>
    );
}
