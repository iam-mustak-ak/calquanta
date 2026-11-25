import { CalculationMethod } from "@/components/tools/CalculationMethod";
import { ToolBreadcrumbs } from "@/components/tools/ToolBreadcrumbs";
import { StudentLoanRepaymentCalculator } from "@/components/calculators/StudentLoanRepaymentCalculator";
import { StudentLoanRepaymentCalculatorContent } from "@/components/calculators/StudentLoanRepaymentCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";
import { toolsData } from "@/data/tools";
import { getBaseSeoTags, generateToolPageJsonLd } from "@/data/seo";

const toolItem = toolsData.find((t) => t.href.includes("/student-loan-repayment-calculator"));
export const metadata = getBaseSeoTags(toolItem);

export default function StudentLoanRepaymentCalculatorPage() {
    const jsonLd = generateToolPageJsonLd(toolItem);

    return (
        <div className="bg-bg-light dark:bg-bg-dark min-h-screen flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <main>
                <ToolBreadcrumbs path="/tools/student-loan-repayment-calculator" title={toolItem?.title ?? "Calculator"} />
                <StudentLoanRepaymentCalculator />
                <CalculationMethod path="/tools/student-loan-repayment-calculator" />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/student-loan-repayment-calculator" />
                </div>
                <StudentLoanRepaymentCalculatorContent />
            </main>
            
            <Footer />
        </div>
    );
}
