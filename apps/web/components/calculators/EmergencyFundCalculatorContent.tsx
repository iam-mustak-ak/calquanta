import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function EmergencyFundCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="emergency-fund-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Build Your Financial Safety Net
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Life is unpredictable. A job loss, medical emergency, or
                        sudden car repair can derail your finances if you
                        aren&apos;t prepared. An **Emergency Fund** is money set
                        aside specifically to cover these unexpected expenses,
                        preventing you from relying on high-interest credit
                        cards or loans. Our calculator helps you determine
                        exactly how much you need to save to feel secure.
                    </p>
                    <p>
                        Most financial experts recommend saving **3 to 6
                        months** worth of essential living expenses. Use this
                        tool to tally your monthly needs and set a realistic
                        savings goal.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    What Counts as an &quot;Essential Expense&quot;?
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Housing & Utilities
                        </h3>
                        <p>
                            Include your rent or mortgage, property taxes,
                            electricity, water, gas, and internet. These are
                            non-negotiable costs to keep a roof over your head.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Food & Groceries
                        </h3>
                        <p>
                            Calculate your basic grocery budget. Do not include
                            dining out or entertainment costs here; in an
                            emergency, you would cut back on luxury spending.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Transportation
                        </h3>
                        <p>
                            Car payments, insurance, gas, or public transit
                            costs needed to get to work or essential
                            appointments.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Debt Minimums
                        </h3>
                        <p>
                            Minimum payments on student loans, credit cards, or
                            personal loans to avoid default and protect your
                            credit score.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Where to Keep Your Emergency Fund
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Your emergency fund should be **liquid** (easily
                        accessible) but separate from your daily checking
                        account so you aren&apos;t tempted to spend it. A
                        **High-Yield Savings Account (HYSA)** is the ideal
                        place. It offers:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Accessibility:</strong> You can transfer
                            money to checking instantly or within days.
                        </li>
                        <li>
                            <strong>Interest:</strong> It earns significantly
                            more interest than a standard savings account (often
                            10-20x more).
                        </li>
                        <li>
                            <strong>Safety:</strong> It is FDIC insured up to
                            $250,000.
                        </li>
                    </ul>
                    <p>
                        Avoid investing your emergency fund in stocks or locking
                        it in long-term CDs, as you might need the cash when the
                        market is down or face penalties for early withdrawal.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            Should I pay off debt or save for an emergency fund
                            first?
                        </AccordionTrigger>
                        <AccordionContent>
                            Ideally, build a small &quot;starter&quot; emergency
                            fund of $1,000 to $2,000 first. This protects you
                            from minor setbacks. Then focus on high-interest
                            debt (credit cards). Once high-interest debt is
                            gone, build your full 3-6 month emergency fund.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Is 3 months enough, or do I need 6 months?
                        </AccordionTrigger>
                        <AccordionContent>
                            If you are single, rent, and have a stable job, 3
                            months might be sufficient. If you have dependents,
                            a mortgage, variable income (freelance), or health
                            issues, aim for 6 months or more for greater
                            security.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Does a credit card count as an emergency fund?
                        </AccordionTrigger>
                        <AccordionContent>
                            No. Relying on credit creates debt, often at high
                            interest rates. An emergency fund is *cash* you own,
                            aimed at *preventing* debt.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
