import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";

export default function Page() {
    return (
        <div className="bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <MortgageCalculator />
            </main>
            <Footer />
        </div>
    );
}
