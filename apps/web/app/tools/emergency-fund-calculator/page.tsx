import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { EmergencyFundCalculator } from "@/components/calculators/EmergencyFundCalculator";
import { EmergencyFundCalculatorContent } from "@/components/calculators/EmergencyFundCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/emergency-fund-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function EmergencyFundCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Emergency Fund Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        description:
            "A free tool to help you calculate and plan your emergency fund savings goal based on monthly expenses.",
        featureList: [
            "Monthly Expense Breakdown",
            "Customizable Target Duration (1-12 months)",
            "Savings Progress Tracking",
            "Shortfall Analysis",
            "Visual Progress Indicator",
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
                <ToolBreadcrumbs path="/tools/emergency-fund-calculator" title={toolItem?.title ?? "Calculator"} />
                <EmergencyFundCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/emergency-fund-calculator" />
                </div>
                <EmergencyFundCalculatorContent />
            </main>
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
