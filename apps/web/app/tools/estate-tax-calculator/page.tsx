import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { EstateTaxCalculator } from "@/components/calculators/EstateTaxCalculator";
import { EstateTaxCalculatorContent } from "@/components/calculators/EstateTaxCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/estate-tax-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function EstateTaxCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Estate Tax Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A free tool to estimate Federal Estate Tax based on gross assets, deductions, and exemptions for the current tax year.",
        featureList: [
            "Federal Estate Tax Estimation",
            "Year-specific Exemption (2023–2026)",
            "Deduction Handling (Debts, Charity, Spouse)",
            "Inheritance Visualization",
            "Effective Tax Rate Calculation",
        ],
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="print:hidden">
                <Header />
            </div>
            <main className="flex-1">
                <ToolBreadcrumbs path="/tools/estate-tax-calculator" title={toolItem?.title ?? "Calculator"} />
                <EstateTaxCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/estate-tax-calculator" />
                </div>
                <EstateTaxCalculatorContent />
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
