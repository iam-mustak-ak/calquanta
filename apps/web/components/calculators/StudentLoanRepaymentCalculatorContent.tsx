import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function StudentLoanRepaymentCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="student-loan-repayment-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Accelerate Your Journey to Debt-Free
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Knowing exactly when you will be free of student loan
                        debt is empowering. While standard calculators tell you
                        your required monthly payment, our **Student Loan
                        Repayment Calculator** answers the more important
                        question: &quot;If I pay $X per month, when will I be
                        free?&quot;
                    </p>
                    <p>
                        This tool allows you to reverse-engineer your payoff
                        strategy. By adjusting your monthly payment amount, you
                        can instantly visualize how your repayment timeline
                        shrinks and how much interest you save. Whether you are
                        making minimum payments or aggressively attacking your
                        debt, understanding your &quot;Debt-Free Date&quot; is
                        crucial for long-term financial planning.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    The Power of Increasing Your Monthly Payment
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Student loans are typically amortized, meaning early
                        payments are mostly interest. However, any payment you
                        make above the accrued interest goes 100% toward the
                        principal balance. Reducing the principal has a
                        compounding effect: a lower principal generates less
                        interest next month, meaning even more of your payment
                        goes to principal, and so on.
                    </p>
                    <p>
                        Even a modest increase in your monthly payment can have
                        outsized results. for example:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Round Up:</strong> Rounding up your payment
                            to the nearest $50 or $100 can shave months off your
                            loan term.
                        </li>
                        <li>
                            <strong>Windfalls:</strong> Applying tax refunds,
                            work bonuses, or birthday money as a one-time
                            principal payment drastically reduces the total
                            interest paid over the life of the loan.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Repayment Plans Explained
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Choosing the right repayment plan affects both your
                        monthly cash flow and total debt cost. Federal loans
                        offer several options:
                    </p>
                    <div className="space-y-4 mt-4">
                        <div>
                            <h3 className="font-bold text-lg">
                                Standard Repayment
                            </h3>
                            <p>
                                Fixed payments for 10 years. This calculates the
                                lowest total interest but has higher monthly
                                payments. This is the default plan for most
                                borrowers.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">
                                Graduated Repayment
                            </h3>
                            <p>
                                Payments start low and increase every two years.
                                This is good for new graduates who expect their
                                income to rise, but you will pay more interest
                                overall than the standard plan.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">
                                Extended Repayment
                            </h3>
                            <p>
                                Payments are fixed or graduated over 25 years.
                                This significantly lowers your monthly bill but
                                massively increases the total interest paid due
                                to the longer term.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">
                                Income-Driven Repayment (IDR)
                            </h3>
                            <p>
                                Payments are capped at a percentage of your
                                discretionary income (10-20%). The loan term is
                                usually 20 or 25 years, after which the
                                remaining balance may be forgiven (though the
                                forgiven amount might be taxable).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Why Principal-Only Payments Matter
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        When paying extra, you must ensure your loan servicer
                        applies the excess to the **principal balance**, not to
                        &quot;future payments.&quot; If applied to future
                        payments, they simply advance your due date, which does
                        not save you interest. Check your lender&apos;s portal
                        or call them to confirm their policy on overpayments.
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
                            How do I find my payoff date?
                        </AccordionTrigger>
                        <AccordionContent>
                            Enter your current loan balance, interest rate, and
                            the amount you plan to pay each month into our
                            calculator. It will instantly project the exact
                            month and year you will be debt-free.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What is a good student loan interest rate?
                        </AccordionTrigger>
                        <AccordionContent>
                            Federal undergraduate loans typically have rates
                            between 3.7% and 5.5% (historically). Graduate and
                            PLUS loans are higher, often 6% to 8%. Private loans
                            vary widely from 3% to 12%+ depending on credit
                            score. Any rate below 5% is generally considered
                            &quot;good.&quot;
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Should I prioritize student loans over investing?
                        </AccordionTrigger>
                        <AccordionContent>
                            It depends on the interest rate. If your loan
                            interest rate is high (e.g., above 6-7%), the
                            guaranteed &quot;return&quot; of paying it off often
                            beats likely stock market returns. If the rate is
                            low (e.g., under 4%), you might mathematically gain
                            more by investing the extra money instead. However,
                            the psychological benefit of being debt-free is
                            invaluable.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            Can I pay off my student loans early without
                            penalty?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes! Federal student loans and almost all private
                            student loans do not have prepayment penalties. You
                            can pay off your loan as fast as you want without
                            being charged extra fees.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            What if my minimum payment is $0 on an IDR plan?
                        </AccordionTrigger>
                        <AccordionContent>
                            If your income is low enough, your required payment
                            on an Income-Driven Plan might be $0. This counts as
                            a &quot;payment&quot; for forgiveness purposes.
                            However, interest may still accrue, potentially
                            increasing your balance unless subsidized by the
                            government (like with the SAVE plan).
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
