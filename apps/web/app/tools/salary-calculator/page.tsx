import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryCalculatorContent } from "@/components/calculators/SalaryCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Salary Calculator 2026 - Paycheck & Net Pay Estimator",
    description:
        "Calculate your accurate take-home pay with our free Salary Calculator. See a detailed breakdown of federal and state taxes, FICA, and deductions.",
    keywords: [
        "salary calculator",
        "paycheck calculator",
        "net pay estimator",
        "take home pay",
        "federal tax calculator",
        "state tax calculator",
        "income tax breakdown",
        "hourly to salary",
    ],
    alternates: {
        canonical: "/tools/salary-calculator",
    },
    openGraph: {
        title: "Salary Calculator - Calculate Take-Home Pay",
        description:
            "Find out exactly how much you'll take home after taxes. Our free salary calculator provides detailed weekly, bi-weekly, and monthly pay estimates.",
        url: "https://calquanta.com/tools/salary-calculator",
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
