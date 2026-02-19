import { StudentLoanCalculator } from "@/components/calculators/StudentLoanCalculator";
import { StudentLoanCalculatorContent } from "@/components/calculators/StudentLoanCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Loan Calculator | Estimate Repayments & Interest",
    description:
        "Calculate accurate student loan payments and see total interest costs. Compare different repayment plans and see how extra payments save you money.",
    keywords: [
        "student loan calculator",
        "college loan payoff",
        "student debt",
        "loan repayment",
        "amortization",
        "federal student loan",
        "private student loan",
        "interest calculator",
    ],
    alternates: {
        canonical: "/tools/student-loan-calculator",
    },
    openGraph: {
        title: "Student Loan Calculator - Plan Your Payoff",
        description:
            "Visualize your student loan repayment journey. Calculate monthly payments and see how to become debt-free faster.",
        type: "website",
        url: "https://calquanta.com/tools/student-loan-calculator",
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
