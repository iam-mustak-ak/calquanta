import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryCalculatorContent } from "@/components/calculators/SalaryCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Salary Calculator & Paycheck Estimator | CalQuanta",
    description:
        "Estimate your take-home pay with our free Salary Calculator. See a breakdown of federal and state taxes, FICA, and deductions for 2024.",
    keywords: [
        "salary calculator",
        "paycheck calculator",
        "take home pay",
        "net pay calculator",
        "tax calculator",
        "income tax",
    ],
    openGraph: {
        title: "Salary Calculator & Paycheck Estimator | CalQuanta",
        description:
            "Calculate your net pay, tax breakdown, and take-home salary. Weekly, bi-weekly, and monthly paycheck estimates.",
        type: "website",
    },
};

export default function SalaryCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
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
