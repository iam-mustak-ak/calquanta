import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { StudentLoanCalculator } from "@/components/calculators/StudentLoanCalculator";
import { StudentLoanCalculatorContent } from "@/components/calculators/StudentLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateSecureJsonLdSchema } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/student-loan-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StudentLoanCalculatorPage() {
    const jsonLd = {
        ...generateSecureJsonLdSchema(toolItem),
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Student Loan Calculator",
        description:
            "A free calculator to estimate student loan payments and interest costs.",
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
                <ToolBreadcrumbs path="/tools/student-loan-calculator" title={toolItem?.title ?? "Calculator"} />
                <StudentLoanCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/student-loan-calculator" />
                </div>
                <StudentLoanCalculatorContent />
            </main>
            
            <Footer />
        </div>
    );
}
