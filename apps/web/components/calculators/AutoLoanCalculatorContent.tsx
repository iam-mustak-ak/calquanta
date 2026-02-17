import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function AutoLoanCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="auto-loan-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Smart Auto Loan Planning
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Buying a new or used car is one of the most significant
                        purchases you will make. While the sticker price is
                        important, the financing terms&mdash;interest rate, loan
                        term, and down payment&mdash;dictate your actual monthly
                        obligation. Our **Auto Loan Estimator** gives you clear
                        insight into what you can afford before you step onto
                        the dealership lot.
                    </p>
                    <p>
                        Dealers often focus on the &quot;monthly payment&quot;
                        to hide the total cost of the car. Use this tool to
                        negotiate based on the out-the-door price and interest
                        rate, ensuring you don&apos;t overpay in interest or
                        sign up for a loan term that keeps you underwater for
                        years.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Hidden Costs to Consider
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The price on the window sticker is never the final
                        price. To get an accurate monthly payment estimate, you
                        must factor in:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Sales Tax:</strong> Varies by state and
                            county, often adding thousands to the total loan
                            amount.
                        </li>
                        <li>
                            <strong>Documentation Fees:</strong> &quot;Doc
                            fees&quot; are charged by the dealer for processing
                            paperwork, ranging from $80 to over $1,000 depending
                            on state laws.
                        </li>
                        <li>
                            <strong>Registration & Title:</strong> State fees to
                            legally register the vehicle in your name.
                        </li>
                        <li>
                            <strong>Trade-In Value:</strong> The value of your
                            current vehicle acts as a down payment, lowering the
                            amount you need to finance and potentially reducing
                            sales tax (in most states).
                        </li>
                        <li>
                            <strong>Down Payment:</strong> Cash you pay upfront.
                            A larger down payment lowers your monthly payment
                            and builds immediate equity, protecting you from
                            depreciation.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Loan Term Strategies
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Standard Terms (36-60 Months)
                        </h3>
                        <p>
                            Traditional auto loans range from 3 to 5 years.
                            These terms typically offer the lowest interest
                            rates. While the monthly payments are higher than
                            longer loans, you pay significantly less interest
                            overall and build equity faster, so you are less
                            likely to owe more than the car is worth.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Long Terms (72-84+ Months)
                        </h3>
                        <p>
                            To make expensive cars appear affordable, dealers
                            offer 7-year or even 8-year loans. While this lowers
                            the monthly payment, it drastically increases the
                            total interest paid. Furthermore, because cars
                            depreciate quickly, you risk being
                            &quot;underwater&quot; (owing more than the
                            car&apos;s value) for a long time.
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
                            How much should I put down on a car?
                        </AccordionTrigger>
                        <AccordionContent>
                            The general recommendation is at least 20% for a new
                            car and 10% for a used car. This helps offset the
                            immediate depreciation that occurs when you drive
                            off the lot, ensuring you don&apos;t immediately owe
                            more than the vehicle is worth (gap equity).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Does my credit score affect my auto loan rate?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes, heavily. Borrowers with excellent credit (720+)
                            qualify for the lowest advertised rates (often
                            0-5%). Those with lower scores may face rates of
                            10-20% or higher. It is often wise to get
                            pre-approved by a credit union before visiting a
                            dealership.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Should I trade in my car or sell it privately?
                        </AccordionTrigger>
                        <AccordionContent>
                            Selling privately usually nets you more money
                            (15-20% more) than a dealer trade-in. However,
                            trading in is more convenient and, in many states,
                            offers a sales tax benefit: you only pay tax on the
                            difference between the new car price and the
                            trade-in value.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            What is &quot;Gap Insurance&quot; and do I need it?
                        </AccordionTrigger>
                        <AccordionContent>
                            Gap insurance covers the difference between what the
                            car is worth and what you owe on the loan if the car
                            is totaled. If you make a small down payment (less
                            than 20%) or take a long loan term (72+ months), gap
                            insurance is highly recommended to protect you
                            financially.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
