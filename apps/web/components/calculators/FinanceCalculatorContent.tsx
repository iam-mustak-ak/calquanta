import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function FinanceCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="finance-calc-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Mastering the Time Value of Money (TVM)
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The Time Value of Money (TVM) is the fundamental concept
                        that money available today is worth more than the same
                        amount in the future due to its potential earning
                        capacity. Our **Finance Calculator (TVM)** allows you to
                        solve for any of the five key variables in financial
                        problems (PV, FV, PMT, Rate, Periods), making it an
                        indispensable tool for investors, students, and
                        financial planners.
                    </p>
                    <p>
                        Whether you are calculating loan payments, determining
                        how much you need to save for a future goal, or figuring
                        out the implied interest rate of an investment, this
                        calculator handles the complex formulas instantly.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Variables Explained
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Present Value (PV)
                        </h3>
                        <p>
                            The current value of a future sum of money or stream
                            of cash flows given a specified rate of return. In a
                            loan, this is the loan amount. In an investment,
                            this is your starting principal.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Future Value (FV)
                        </h3>
                        <p>
                            The value of a current asset at a specified date in
                            the future based on an assumed rate of growth. This
                            tells you what your investment will be worth.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Payment (PMT)
                        </h3>
                        <p>
                            The amount paid or received during each period. For
                            a loan, this is your monthly payment. For a savings
                            plan, this is your monthly contribution.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Rate & Periods (N)
                        </h3>
                        <p>
                            <strong>N</strong> is the total number of
                            compounding periods (e.g., 30 years x 12 months =
                            360).
                            <strong>Rate</strong> is the interest rate per
                            period.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Common Financial Problems Solved
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Retirement Planning:</strong> Solve for PMT
                            to see how much you need to save monthly to reach $1
                            million (FV) in 30 years.
                        </li>
                        <li>
                            <strong>Loan Amortization:</strong> Solve for PMT to
                            find the payment on a $300,000 mortgage at 6%
                            interest.
                        </li>
                        <li>
                            <strong>Investment Returns:</strong> Solve for Rate
                            to see what annual return you need to double your
                            money in 7 years.
                        </li>
                        <li>
                            <strong>Lump Sum vs. Annuity:</strong> Compare the
                            PV of a lottery lump sum against the FV of annuity
                            payments.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            Why is my answer negative?
                        </AccordionTrigger>
                        <AccordionContent>
                            Financial calculators follow a &quot;cash flow sign
                            convention.&quot; Money flowing *in* to you (like a
                            loan you receive) is positive (+). Money flowing
                            *out* (like a payment you make or money you invest)
                            is negative (-). If you solve for a payment, it will
                            usually be negative because it is money leaving your
                            pocket.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What is &quot;Begin&quot; vs &quot;End&quot; mode?
                        </AccordionTrigger>
                        <AccordionContent>
                            <strong>End Mode</strong> (most common) assumes
                            payments are made at the end of the period (e.g.,
                            mortgages, car loans). <strong>Begin Mode</strong>
                            assumes payments are made at the beginning (e.g.,
                            rent, tuition). This affects the interest
                            calculation slightly.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            How do I calculate for inflation?
                        </AccordionTrigger>
                        <AccordionContent>
                            To account for inflation, you can use a
                            &quot;real&quot; interest rate instead of the
                            nominal rate. Real Rate &#8776; Nominal Rate -
                            Inflation Rate.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
