import { Banknote, PiggyBank, Scale, TrendingUp } from "@/components/content-icons";

export function InflationCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    What is Inflation and Why Does it Matter?
                </h2>
                <div className="cq-prose">
                    <p className="text-lg leading-relaxed">
                        Inflation is the rate at which the general level of
                        prices for goods and services is rising, and,
                        consequently, the purchasing power of currency is
                        falling. Central banks attempt to limit inflation—and
                        avoid deflation—in order to keep the economy running
                        smoothly.
                    </p>
                    <p>
                        For individuals, inflation is a &quot;hidden tax&quot;
                        that reduces the value of savings. If you keep $1,000 in
                        a safe for 20 years, it will still be $1,000, but it
                        might only buy half as many groceries as it once did.
                        Understanding these calculations is vital for long-term{" "}
                        <strong>retirement planning</strong> and <strong>investment strategy</strong>.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6 text-brand">
                        <PiggyBank className="w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        Impact on Savings
                    </h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        If your savings interest rate is lower than the
                        inflation rate, you are effectively losing money in
                        terms of real purchasing power, even if your balance is
                        growing.
                    </p>
                </div>
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6 text-brand">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">Cost of Living</h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        Annual salary increases are often measured against the{" "}
                        <strong>Consumer Price Index (CPI)</strong>. A raise that
                        doesn&apos;t beat inflation is technically a pay cut in
                        real value.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    How Inflation is Measured
                </h2>
                <div className="cq-prose">
                    <p>
                        Economists use various indices to track inflation, but
                        the most common is the <strong>Consumer Price Index (CPI)</strong>.
                        This measures the average change over time in the prices
                        paid by urban consumers for a market basket of consumer
                        goods and services.
                    </p>
                    <ul className="list-disc pl-6 space-y-3">
                        <li>
                            <strong>Core Inflation:</strong> Excludes volatile
                            food and energy prices to see long-term trends.
                        </li>
                        <li>
                            <strong>Hyperinflation:</strong> Exceptionally high
                            and accelerating inflation (typically over 50% per
                            month).
                        </li>
                        <li>
                            <strong>Deflation:</strong> A decrease in the
                            general price level of goods and services (negative
                            inflation).
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            What is a &quot;normal&quot; inflation rate?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Most central banks, including the Federal Reserve in
                            the US, target an annual inflation rate of
                            approximately <strong>2%</strong>. This is considered enough to
                            encourage spending and investment without eroding
                            purchasing power too quickly.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            How do I protect my money from inflation?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Investors often use &quot;inflation hedges&quot;
                            such as real estate, gold, commodities, or
                            inflation-protected securities like <strong>TIPS</strong>{" "}
                            (Treasury Inflation-Protected Securities).
                            Diversifying into the stock market historically
                            provides returns that exceed inflation over long
                            periods.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            What causes inflation?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            The two main causes are <strong>Demand-Pull inflation</strong>{" "}
                            (when demand for goods exceeds supply) and{" "}
                            <strong>Cost-Push inflation</strong> (when production costs, like
                            wages or raw materials, increase and are passed on
                            to consumers).
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            Is inflation always bad?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Not necessarily. Low, stable inflation is often a
                            sign of a growing economy. It encourages people to
                            buy now rather than wait (preventing stagnation) and
                            makes it easier for borrowers to pay back debts with
                            &quot;cheaper&quot; future dollars.
                        </div>
                    </details>
                </div>
            </section>

            <section className="cq-callout-accent p-8 text-center sm:p-12">
                <h2 className="cq-heading mb-4">
                    Master Your Financial Future
                </h2>
                <p className="text-lg text-cq-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                    Use CalQuanta&apos;s financial suite to outpace inflation
                    and build generational wealth. Knowledge is the first step
                    to protection.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <Banknote className="w-4 h-4 text-brand" />
                        Data-Driven
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <Scale className="w-4 h-4 text-brand" />
                        Real-World Accuracy
                    </span>
                </div>
            </section>
        </div>
    );
}
