import { StudentLoanCalculator } from "@/components/calculators/StudentLoanCalculator";
import { StudentLoanCalculatorContent } from "@/components/calculators/StudentLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Loan Calculator | CalQuanta",
    description:
        "Calculate monthly repayments, total interest, and see how extra payments can save you money.",
    keywords: [
        "student loan calculator",
        "college loan payoff",
        "student debt",
        "loan repayment",
        "amortization",
    ],
    openGraph: {
        title: "Student Loan Calculator | CalQuanta",
        description:
            "Plan your student loan payoff. Calculate monthly payments and see amortization schedules.",
        type: "website",
    },
};

export default function StudentLoanCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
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
