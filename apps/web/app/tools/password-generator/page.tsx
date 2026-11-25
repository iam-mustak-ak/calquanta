import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { PasswordGenerator } from "@/components/calculators/PasswordGenerator";
import { PasswordGeneratorContent } from "@/components/calculators/PasswordGeneratorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/password-generator"));
export const metadata = getBaseSeoTags(toolItem);

export default function PasswordGeneratorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="cq-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/password-generator" title={toolItem?.title ?? "Calculator"} />
                <PasswordGenerator />
                <CalculationMethod path="/tools/password-generator" />

                <RelatedTools currentPath="/tools/password-generator" />

                <PasswordGeneratorContent />
            </main>

            <Footer />
        </div>
    );
}
