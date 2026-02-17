import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function CompoundInterestCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="compound-interest-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    The Eighth Wonder of the World
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Albert Einstein famously called compound interest the
                        &quot;eighth wonder of the world,&quot; stating,
                        &quot;He who understands it, earns it... he who
                        doesn&apos;t... pays it.&quot; Compound interest is the
                        process where the interest you earn on your money starts
                        earning interest itself. Over time, this snowball effect
                        can turn modest monthly savings into a substantial nest
                        egg.
                    </p>
                    <p>
                        Our **Compound Interest Calculator** helps you visualize
                        this powerful force. By inputting your initial
                        investment, monthly contributions, interest rate, and
                        time horizon, you can see exactly how your money will
                        grow exponentially.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Variables Driving Growth
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">Time</h3>
                        <p>
                            Time is your greatest asset. The longer your money
                            stays invested, the more it compounds. Starting 10
                            years earlier can double or triple your final
                            outcome with the same monthly contribution.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Interest Rate
                        </h3>
                        <p>
                            The rate of return determines how fast your money
                            grows. While savings accounts offer 0.5% to 4%,
                            stock market index funds have historically returned
                            around 10% annually over long periods (before
                            inflation).
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Compounding Frequency
                        </h3>
                        <p>
                            How often is interest added to the principal? Daily
                            compounding grows wealth faster than monthly or
                            annual compounding because the interest has more
                            opportunities to earn more interest.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Regular Contributions
                        </h3>
                        <p>
                            Adding a fixed amount monthly (Dollar Cost
                            Averaging) accelerates growth significantly and
                            smooths out market volatility risk over time.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            What is the Rule of 72?
                        </AccordionTrigger>
                        <AccordionContent>
                            The Rule of 72 is a quick way to estimate how long
                            it takes for your investment to double. Divide 72 by
                            your annual interest rate. For example, at an 8%
                            return, your money will double in approximately 9
                            years (72 / 8 = 9).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Simple vs. Compound Interest: What is the
                            difference?
                        </AccordionTrigger>
                        <AccordionContent>
                            Simple interest is calculated only on the principal
                            amount. Compound interest is calculated on the
                            principal
                            <strong>plus</strong> any accumulated interest.
                            Investments almost always use compound interest,
                            which is why they grow exponentially.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            How does inflation affect my returns?
                        </AccordionTrigger>
                        <AccordionContent>
                            Inflation reduces purchasing power over time. If
                            your investment grows by 7% but inflation is 3%,
                            your &quot;real&quot; return is approximately 4%. It
                            is important to aim for returns that outpace
                            inflation to build true wealth.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
