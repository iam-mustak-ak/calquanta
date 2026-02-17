import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function AmortizationScheduleContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="top-banner" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Visualize Your Loan Payoff Journey
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        An amortization schedule is a complete table of periodic
                        loan payments, showing the amount of principal and the
                        amount of interest that comprise each payment until the
                        loan is paid off at the end of its term. Our
                        **Amortization Schedule Calculator** breaks down every
                        single payment to show you exactly where your money is
                        going.
                    </p>
                    <p>
                        Understanding amortization is key to savvy borrowing. In
                        the early years of a long-term loan (like a mortgage),
                        the vast majority of your payment goes to interest,
                        barely touching the principal. Seeing this visually
                        often motivates borrowers to make extra principal
                        payments to break the cycle and build equity faster.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Components of Amortization
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Principal Payment
                        </h3>
                        <p>
                            This is the portion of your monthly payment that
                            reduces your outstanding loan balance. As the loan
                            balance decreases, the interest charged decreases,
                            allowing more of your fixed monthly payment to be
                            applied to the principal.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Interest Payment
                        </h3>
                        <p>
                            This is the cost of borrowing the money. It is
                            calculated based on your *current* outstanding
                            balance. This is why interest payments are highest
                            at the start of the loan and lowest at the end.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Benefits of an Amortization Schedule
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Track Equity Building:</strong> accurate
                            tracking of when you will reach 20% equity (to
                            remove PMI) or 100% equity (debt-free).
                        </li>
                        <li>
                            <strong>Tax Preparation:</strong> Mortgage interest
                            is often tax-deductible. The schedule helps estimate
                            your annual interest costs for tax planning.
                        </li>
                        <li>
                            <strong>Refinance Decisions:</strong> By seeing how
                            much interest is left on your current loan vs. a new
                            loan, you can make a mathematical decision on
                            whether refinancing makes sense.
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
                            What is negative amortization?
                        </AccordionTrigger>
                        <AccordionContent>
                            Negative amortization occurs when your monthly
                            payment is less than the interest charges. The
                            unpaid interest is added to your loan balance,
                            causing you to owe *more* over time rather than
                            less. This is risky and rare in standard loans.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Does making extra payments change the schedule?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes! Any extra payment applied to principal reduces
                            the loan balance immediately. This reduces future
                            interest charges and shortens the total loan term,
                            effectively &quot;deleting&quot; payments from the
                            end of your schedule.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Why is my principal payment so low at the beginning?
                        </AccordionTrigger>
                        <AccordionContent>
                            This is due to the math of compound interest.
                            Interest is calculated on the remaining balance. At
                            the start, your balance is highest, so the interest
                            charge is highest, consuming most of your fixed
                            monthly payment.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
