import { StudentLoanRepaymentCalculator } from "@/components/calculators/StudentLoanRepaymentCalculator";
import { StudentLoanRepaymentCalculatorContent } from "@/components/calculators/StudentLoanRepaymentCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Loan Repayment Calculator | CalQuanta",
    description:
        "Find out exactly when you'll be debt-free based on your budget. Calculate time to payoff and total interest.",
    keywords: [
        "student loan repayment calculator",
        "payoff calculator",
        "student debt",
        "loan timeline",
        "debt free date",
    ],
    openGraph: {
        title: "Student Loan Repayment Calculator | CalQuanta",
        description:
            "Visualize your student loan payoff timeline and see how fast you can be debt-free.",
        type: "website",
    },
};

export default function StudentLoanRepaymentCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        name: "Student Loan Repayment Calculator",
        description:
            "A calculator to estimate time to payoff for student loans based on monthly payment.",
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
                <StudentLoanRepaymentCalculator />
                <div className="print:hidden">
                    <RelatedTools currentPath="/tools/student-loan-repayment-calculator" />
                </div>
                <StudentLoanRepaymentCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
