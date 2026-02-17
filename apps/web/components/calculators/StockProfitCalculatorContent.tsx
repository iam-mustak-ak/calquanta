import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function StockProfitCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="stock-calc-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Track Your Trading Performance
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Successful trading requires more than just picking
                        winners; it requires managing costs and understanding
                        your Return on Investment (ROI). Our **Stock Profit
                        Calculator** helps you quickly determine the
                        profitability of a trade by factoring in buying price,
                        selling price, quantity, and trading commissions.
                    </p>
                    <p>
                        Knowing your break-even point is crucial. This tool
                        calculates exactly how much the stock price needs to
                        rise just to cover your transaction costs, giving you a
                        clear picture of your real entry price.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Metrics for Traders
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">ROI (%)</h3>
                        <p>
                            Return on Investment measures the efficiency of a
                            trade. It is the net profit divided by the total
                            investment cost. A positive ROI means you made
                            money; negative means you lost.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Break-Even Price
                        </h3>
                        <p>
                            This is the price at which you neither make nor lose
                            money. It is higher than your buy price because it
                            includes the buy commission and the sell commission.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Total Investment
                        </h3>
                        <p>
                            The total cash outlay required to enter the trade.
                            This equals (Share Price × Quantity) + Buy
                            Commission.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Net Profit
                        </h3>
                        <p>
                            Your actual take-home earnings after all expenses.
                            Calculation: (Sell Value - Sell Commission) - (Buy
                            Value + Buy Commission).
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
                            How do commissions affect my profit?
                        </AccordionTrigger>
                        <AccordionContent>
                            Commissions eat into your profits from both ends.
                            You pay to buy and pay to sell. On small trades,
                            fixed commissions (e.g., $9.99/trade) can
                            significantly reduce your percentage return,
                            requiring a much larger stock move just to break
                            even.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Does this calculate capital gains tax?
                        </AccordionTrigger>
                        <AccordionContent>
                            No, this calculator determines your *gross* profit
                            before taxes. Short-term capital gains (held less
                            than a year) are taxed as ordinary income, while
                            long-term gains have lower tax rates. Consult a tax
                            professional for your specific liability.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            What is a &quot;Stop Loss&quot;?
                        </AccordionTrigger>
                        <AccordionContent>
                            A stop loss is an order to sell a stock when it
                            reaches a certain price. It is a risk management
                            tool to limit your potential loss on a trade. You
                            can use this calculator to see how much you would
                            lose if your stop loss is triggered.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
