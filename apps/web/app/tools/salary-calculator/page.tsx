import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryCalculatorContent } from "@/components/calculators/SalaryCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/salary-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function SalaryCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Salary Calculator",
        description:
            "A free tool to calculate net pay and taxes based on annual salary.",
        brand: {
            "@type": "Brand",
            name: "CalQuanta",
        },
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    };

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/salary-calculator" title={toolItem?.title ?? "Calculator"} />
                <SalaryCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/salary-calculator" />
                </div>
                <SalaryCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
