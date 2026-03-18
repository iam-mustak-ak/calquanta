import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Banknote, PiggyBank, Scale, TrendingUp } from "lucide-react";

export function InflationCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    What is Inflation and Why Does it Matter?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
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
                        Understanding these calculations is vital for long-term
                        **retirement planning** and **investment strategy**.
                    </p>
                </div>
            </section>

            <div className="grid md:grid-cols-2 gap-8 py-8">
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand">
                        <PiggyBank className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        Impact on Savings
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        If your savings interest rate is lower than the
                        inflation rate, you are effectively losing money in
                        terms of real purchasing power, even if your balance is
                        growing.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Cost of Living</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Annual salary increases are often measured against the
                        **Consumer Price Index (CPI)**. A raise that
                        doesn&apos;t beat inflation is technically a pay cut in
                        real value.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    How Inflation is Measured
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Economists use various indices to track inflation, but
                        the most common is the **Consumer Price Index (CPI)**.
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
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            What is a &quot;normal&quot; inflation rate?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Most central banks, including the Federal Reserve in
                            the US, target an annual inflation rate of
                            approximately **2%**. This is considered enough to
                            encourage spending and investment without eroding
                            purchasing power too quickly.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            How do I protect my money from inflation?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Investors often use &quot;inflation hedges&quot;
                            such as real estate, gold, commodities, or
                            inflation-protected securities like **TIPS**
                            (Treasury Inflation-Protected Securities).
                            Diversifying into the stock market historically
                            provides returns that exceed inflation over long
                            periods.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            What causes inflation?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            The two main causes are **Demand-Pull inflation**
                            (when demand for goods exceeds supply) and
                            **Cost-Push inflation** (when production costs, like
                            wages or raw materials, increase and are passed on
                            to consumers).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Is inflation always bad?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Not necessarily. Low, stable inflation is often a
                            sign of a growing economy. It encourages people to
                            buy now rather than wait (preventing stagnation) and
                            makes it easier for borrowers to pay back debts with
                            &quot;cheaper&quot; future dollars.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <section className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700"></div>
                <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                    Master Your Financial Future
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                    Use CalQuanta&apos;s financial suite to outpace inflation
                    and build generational wealth. Knowledge is the first step
                    to protection.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Banknote className="w-4 h-4 text-brand" />
                        Data-Driven
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Scale className="w-4 h-4 text-brand" />
                        Real-World Accuracy
                    </span>
                </div>
            </section>
        </div>
    );
}
