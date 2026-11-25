import { CreditCard, ShieldCheck, TrendingDown, Zap } from "@/components/content-icons";

export function CreditCardPayoffCalculatorContent() {
    return (
        <div className="cq-content">
            <div className="space-y-16">
                {/* Educational Content */}
                <div className="cq-prose -slate">
                    <h2 className="cq-heading mb-4">
                        Master Your Path to{" "}
                        <span className="text-brand">Debt Freedom</span>
                    </h2>
                    <p className="text-xl text-cq-text-muted leading-relaxed">
                        Credit card debt can feel like a heavy burden, primarily
                        due to high interest rates that compound over time. The
                        Credit Card Payoff Calculator is designed to give you
                        clarity on exactly how your payments impact your balance
                        and how much &quot;rent&quot; you are paying to the bank
                        in interest.
                    </p>

                    <div className="cq-prose grid grid-cols-1 md:grid-cols-2 gap-8 my-12 not-">
                        <div className="space-y-8">
                            <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6">
                                <TrendingDown className="text-brand w-6 h-6" />
                            </div>
                            <h3 className="cq-subheading mb-3">
                                Interest Minimization
                            </h3>
                            <p className="text-cq-text-muted text-sm leading-relaxed">
                                By increasing your monthly payment even by $50,
                                you reduce the principal faster, which lowers
                                the interest charge for every subsequent month.
                            </p>
                        </div>
                        <div className="space-y-8">
                            <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6">
                                <ShieldCheck className="text-brand w-6 h-6" />
                            </div>
                            <h3 className="cq-subheading mb-3">
                                Payoff Goal Setting
                            </h3>
                            <p className="text-cq-text-muted text-sm leading-relaxed">
                                Switch to &quot;Payoff Goal&quot; mode to see
                                exactly how much you need to contribute monthly
                                to be debt-free by a specific date.
                            </p>
                        </div>
                    </div>

                    <h3 className="cq-subheading mb-3 mt-12">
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
                    <h2 className="cq-heading mb-4 flex items-center gap-3">
                        <Zap className="text-brand w-6 h-6" />
                        Frequently Asked Questions
                    </h2>
                    <div
                        className="content-faq w-full space-y-4"
                    >
                        <details
                            className="content-faq-item cq-tool-tile px-6 overflow-hidden"
                        >
                            <summary className="content-faq-question text-left font-bold text-lg hover:no-underline py-6">
                                What is APR and how is it calculated?
                            </summary>
                            <div className="content-faq-answer text-cq-text-muted pb-6 leading-relaxed">
                                APR stands for Annual Percentage Rate. However,
                                credit card interest is typically calculated
                                daily. Our calculator uses a monthly compounding
                                model (APR / 12) to provide an accurate
                                projection of your payoff timeline and interest
                                costs.
                            </div>
                        </details>

                        <details
                            className="content-faq-item cq-tool-tile px-6 overflow-hidden"
                        >
                            <summary className="content-faq-question text-left font-bold text-lg hover:no-underline py-6">
                                How much can I save by paying extra?
                            </summary>
                            <div className="content-faq-answer text-cq-text-muted pb-6 leading-relaxed">
                                Even small extra payments can make a massive
                                difference. Because of compounding interest, the
                                interest you save at the beginning of your
                                journey prevents future interest from living on
                                that money. Use the &quot;Payoff Goal&quot; mode
                                to see the dramatic difference in &quot;Total
                                Interest&quot; when you shorten your timeline.
                            </div>
                        </details>

                        <details
                            className="content-faq-item cq-tool-tile px-6 overflow-hidden"
                        >
                            <summary className="content-faq-question text-left font-bold text-lg hover:no-underline py-6">
                                Should I consolidate my credit card debt?
                            </summary>
                            <div className="content-faq-answer text-cq-text-muted pb-6 leading-relaxed">
                                If you can find a personal loan or a balance
                                transfer card with a significantly lower
                                interest rate than your current cards,
                                consolidation can save you thousands. Use this
                                calculator to see your current &quot;Cost of
                                Borrowing&quot; and compare it to the projected
                                interest of a lower-rate loan.
                            </div>
                        </details>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="cq-callout-accent p-8 text-center sm:p-12">
                    <h2 className="cq-heading mb-4">
                        Ready to be Debt Free?
                    </h2>
                    <p className="text-lg text-cq-text-muted max-w-2xl mx-auto mb-10">
                        Information is the first step toward action. Use the
                        insights from this calculator to re-negotiate your rates
                        or adjust your budget.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm">
                            <CreditCard className="w-4 h-4 text-brand" />
                            No login required
                        </span>
                        <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm">
                            <ShieldCheck className="w-4 h-4 text-brand" />
                            Fully Anonymous
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
