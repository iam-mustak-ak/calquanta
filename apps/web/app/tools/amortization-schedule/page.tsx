import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { AmortizationCalculator } from "@/components/calculators/AmortizationCalculator";
import { AmortizationScheduleContent } from "@/components/calculators/AmortizationScheduleContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/amortization-schedule"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Amortization Schedule Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A comprehensive tool to generate loan amortization schedules with principal and interest breakdown.",
        featureList: [
            "Monthly Payment Calculation",
            "Principal vs Interest Visualization",
            "Full Amortization Table",
            "Export to PDF and CSV",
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
                <ToolBreadcrumbs path="/tools/amortization-schedule" title={toolItem?.title ?? "Calculator"} />
                <AmortizationCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/amortization-schedule" />
                </div>
                <AmortizationScheduleContent />
            </main>
            
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
