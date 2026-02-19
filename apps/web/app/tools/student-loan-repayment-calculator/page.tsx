import { StudentLoanRepaymentCalculator } from "@/components/calculators/StudentLoanRepaymentCalculator";
import { StudentLoanRepaymentCalculatorContent } from "@/components/calculators/StudentLoanRepaymentCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Loan Repayment Calculator | Debt-Free Date Estimator",
    description:
        "Calculate how long it will take to pay off your student loans based on your monthly budget. Discover your debt-free date and total interest saved.",
    keywords: [
        "student loan repayment calculator",
        "payoff calculator",
        "student debt",
        "loan timeline",
        "debt free date",
        "early payoff calculator",
        "student loan prepayment",
    ],
    alternates: {
        canonical: "/tools/student-loan-repayment-calculator",
    },
    openGraph: {
        title: "Student Loan Repayment - When Will You Be Debt Free?",
        description:
            "Visualize your path to financial freedom. See exactly when your student loans will be paid off.",
        type: "website",
        url: "https://calquanta.com/tools/student-loan-repayment-calculator",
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
