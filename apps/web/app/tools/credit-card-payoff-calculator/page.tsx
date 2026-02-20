import { CreditCardPayoffCalculator } from "@/components/calculators/CreditCardPayoffCalculator";
import { CreditCardPayoffCalculatorContent } from "@/components/calculators/CreditCardPayoffCalculatorContent";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { RelatedTools } from "@/components/tools/RelatedTools";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Credit Card Payoff Calculator | Debt Freedom Planner",
    description:
        "Free Credit Card Payoff Calculator. See how long it takes to pay off your balance and save thousands in interest with extra payments.",
    keywords: [
        "credit card payoff calculator",
        "debt payoff planner",
        "credit card interest calculator",
        "pay off credit card",
        "debt reduction calculator",
        "apr calculator",
    ],
};

export default function CreditCardPayoffCalculatorPage() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <CreditCardPayoffCalculator />

                <RelatedTools currentPath="/tools/credit-card-payoff-calculator" />

                <CreditCardPayoffCalculatorContent />
            </main>
            <Footer />
        </div>
    );
}
