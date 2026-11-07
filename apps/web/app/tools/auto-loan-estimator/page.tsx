import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { AutoLoanCalculator } from "@/components/calculators/AutoLoanCalculator";
import { AutoLoanCalculatorContent } from "@/components/calculators/AutoLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/auto-loan-estimator"));
export const metadata = getBaseSeoTags(toolItem);

export default function Page() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CalQuanta Auto Loan Estimator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            url: "https://www.calquanta.com/tools/auto-loan-estimator",
        },
        description:
            "A comprehensive auto loan calculator to estimate monthly car payments, total interest, and tax.",
        featureList: [
            "Monthly Payment Calculation",
            "Trade-in Value Integration",
            "Sales Tax & Fees Calculation",
            "Amortization Schedule",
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
                <ToolBreadcrumbs path="/tools/auto-loan-estimator" title={toolItem?.title ?? "Calculator"} />
                <AutoLoanCalculator />

                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/auto-loan-estimator" />
                </div>
                <AutoLoanCalculatorContent />
            </main>
            
            <div className="print:hidden">
                
                <Footer />
            </div>
        </div>
    );
}
