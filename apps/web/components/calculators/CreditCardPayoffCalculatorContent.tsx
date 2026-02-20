import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { CreditCard, ShieldCheck, TrendingDown, Zap } from "lucide-react";

export function CreditCardPayoffCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <div className="space-y-16">
                {/* Educational Content */}
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">
                        Master Your Path to{" "}
                        <span className="text-brand">Debt Freedom</span>
                    </h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                        Credit card debt can feel like a heavy burden, primarily
                        due to high interest rates that compound over time. The
                        Credit Card Payoff Calculator is designed to give you
                        clarity on exactly how your payments impact your balance
                        and how much &quot;rent&quot; you are paying to the bank
                        in interest.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 my-12 not-prose">
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-4xl border border-slate-200 dark:border-slate-700 shadow-sm">
                            <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                <TrendingDown className="text-brand w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">
                                Interest Minimization
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                By increasing your monthly payment even by $50,
                                you reduce the principal faster, which lowers
                                the interest charge for every subsequent month.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-4xl border border-slate-200 dark:border-slate-700 shadow-sm">
                            <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                <ShieldCheck className="text-brand w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">
                                Payoff Goal Setting
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Switch to &quot;Payoff Goal&quot; mode to see
                                exactly how much you need to contribute monthly
                                to be debt-free by a specific date.
                            </p>
                        </div>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-12 mb-6">
                        Key Payoff Strategies
                    </h3>
                    <p>
                        There are two popular mathematical approaches to paying
                        off credit card debt:
                    </p>
                    <ul>
                        <li>
                            <strong>The Debt Avalanche:</strong> Pay the minimum
                            on all cards, but put every extra dollar toward the
                            card with the <strong>highest interest rate</strong>
                            . This is the mathematically superior method as it
                            minimizes total interest paid.
                        </li>
                        <li>
                            <strong>The Debt Snowball:</strong> Pay the minimum
                            on all cards, but put extra money toward the card
                            with the <strong>lowest balance</strong>. This
                            provides psychological wins faster, which can help
                            with long-term motivation.
                        </li>
                    </ul>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-8">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                        <Zap className="text-brand w-6 h-6" />
                        Frequently Asked Questions
                    </h2>
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-4"
                    >
                        <AccordionItem
                            value="item-1"
                            className="border border-slate-200 dark:border-slate-800 rounded-3xl px-6 bg-white dark:bg-slate-900 overflow-hidden"
                        >
                            <AccordionTrigger className="text-left font-bold text-lg hover:no-underline py-6">
                                What is APR and how is it calculated?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 dark:text-slate-400 pb-6 leading-relaxed">
                                APR stands for Annual Percentage Rate. However,
                                credit card interest is typically calculated
                                daily. Our calculator uses a monthly compounding
                                model (APR / 12) to provide an accurate
                                projection of your payoff timeline and interest
                                costs.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem
                            value="item-2"
                            className="border border-slate-200 dark:border-slate-800 rounded-3xl px-6 bg-white dark:bg-slate-900 overflow-hidden"
                        >
                            <AccordionTrigger className="text-left font-bold text-lg hover:no-underline py-6">
                                How much can I save by paying extra?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 dark:text-slate-400 pb-6 leading-relaxed">
                                Even small extra payments can make a massive
                                difference. Because of compounding interest, the
                                interest you save at the beginning of your
                                journey prevents future interest from living on
                                that money. Use the &quot;Payoff Goal&quot; mode
                                to see the dramatic difference in &quot;Total
                                Interest&quot; when you shorten your timeline.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem
                            value="item-3"
                            className="border border-slate-200 dark:border-slate-800 rounded-3xl px-6 bg-white dark:bg-slate-900 overflow-hidden"
                        >
                            <AccordionTrigger className="text-left font-bold text-lg hover:no-underline py-6">
                                Should I consolidate my credit card debt?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 dark:text-slate-400 pb-6 leading-relaxed">
                                If you can find a personal loan or a balance
                                transfer card with a significantly lower
                                interest rate than your current cards,
                                consolidation can save you thousands. Use this
                                calculator to see your current &quot;Cost of
                                Borrowing&quot; and compare it to the projected
                                interest of a lower-rate loan.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                {/* Final CTA */}
                <div className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700"></div>
                    <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                        Ready to be Debt Free?
                    </h2>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 relative z-10">
                        Information is the first step toward action. Use the
                        insights from this calculator to re-negotiate your rates
                        or adjust your budget.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                        <span className="flex items-center gap-2 px-6 py-3 bg-white/10 rounded-2xl font-bold text-sm">
                            <CreditCard className="w-4 h-4 text-brand" />
                            No login required
                        </span>
                        <span className="flex items-center gap-2 px-6 py-3 bg-white/10 rounded-2xl font-bold text-sm">
                            <ShieldCheck className="w-4 h-4 text-brand" />
                            Fully Anonymous
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
