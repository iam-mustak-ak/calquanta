import { AdUnit } from "@/components/ads/AdUnit";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function StudentLoanCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <AdUnit slot="student-loan-calc-top" />
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Master Your Student Loan Repayment
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Managing student loan debt is a significant financial
                        challenge for millions of graduates. Whether you have
                        federal loans, private loans, or a mix of both,
                        understanding your repayment options is the first step
                        toward financial freedom. Our **Student Loan
                        Calculator** empowers you to visualize your debt,
                        calculate your monthly obligations, and stratgeize the
                        most effective payoff plan.
                    </p>
                    <p>
                        By inputting your current loan balance, interest rate,
                        and loan term, you can instantly see your estimated
                        monthly payment. Furthermore, the tool allows you to
                        simulate the impact of making extra payments. Seeing how
                        a small additional amount each month can slash years off
                        your repayment timeline and save you thousands in
                        interest is often the motivation needed to become
                        debt-free faster.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How Student Loan Interest Works
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Student loans typically accrue interest daily. This
                        means that every day, a small percentage of your
                        outstanding principal balance is added to what you owe.
                        The formula generally looks like this:
                    </p>
                    <blockquote className="border-l-4 border-brand pl-4 italic my-4">
                        (Outstanding Principal Balance × Interest Rate Factor) =
                        Daily Interest
                    </blockquote>
                    <p>
                        When you make a payment, it is first applied to any late
                        fees, then to the accrued interest, and finally to the
                        principal balance. In the early stages of a standard
                        repayment plan, a significant portion of your payment
                        goes toward interest, leaving the principal balance to
                        decrease slowly. This is why making extra payments
                        specifically designated for the principal is so
                        powerful.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Strategies to Pay Off Loans Faster
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        If your goal is to eliminate student debt quickly,
                        consider these proven strategies using our calculator to
                        verify the savings:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>The Avalanche Method:</strong> Focus your
                            extra payments on the loan with the highest interest
                            rate first while making minimum payments on the
                            others. This mathematically saves you the most money
                            on interest over time.
                        </li>
                        <li>
                            <strong>The Snowball Method:</strong> Focus on
                            paying off the loan with the smallest balance first.
                            The psychological win of eliminating a loan quickly
                            can keep you motivated to tackle the larger debts.
                        </li>
                        <li>
                            <strong>Bi-Weekly Payments:</strong> Instead of
                            monthly payments, pay half your monthly amount every
                            two weeks. This results in making one full extra
                            payment per year without significantly impacting
                            your monthly budget (26 half-payments = 13 full
                            payments).
                        </li>
                        <li>
                            <strong>Refinancing:</strong> If you have good
                            credit and a steady income, you might qualify for a
                            lower interest rate through a private lender.
                            Refinancing can lower your monthly payment or help
                            you pay off debt faster, but be careful about losing
                            federal benefits like income-driven repayment plans
                            or forgiveness.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Federal vs. Private Loans
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Federal Student Loans
                        </h3>
                        <p>
                            Funded by the federal government, these loans often
                            have fixed interest rates and come with significant
                            protections. Benefits include **Income-Driven
                            Repayment (IDR)** plans, which cap payments based on
                            your income, and potential **Public Service Loan
                            Forgiveness (PSLF)** for qualifying government and
                            non-profit employees. They also offer deferment and
                            forbearance options during financial hardship.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Private Student Loans
                        </h3>
                        <p>
                            Issued by banks, credit unions, and online lenders,
                            private loans are based on your creditworthiness.
                            Interest rates can be fixed or variable and are
                            often higher than federal rates for borrowers with
                            less-than-perfect credit. Private loans generally
                            lack the flexible repayment options and forgiveness
                            programs found in federal loans, making strict
                            repayment planning essential.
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
                            How are student loan payments calculated?
                        </AccordionTrigger>
                        <AccordionContent>
                            Most student loans use a simple interest formula.
                            The monthly payment is calculated to ensure that all
                            interest accrued is paid, plus a portion of the
                            principal, so that the loan is fully paid off by the
                            end of the term (standard repayment is usually 10
                            years).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Will making extra payments save me money?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes, absolutely. Since interest accrues on the
                            outstanding principal balance, reducing that balance
                            faster means less interest accumulates. Every dollar
                            you pay above your minimum payment goes directly to
                            reducing the principal (after accrued interest is
                            covered), shortening your loan term and saving you
                            money.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Can I consolidate my student loans?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes. Federal loans can be consolidated into a Direct
                            Consolidation Loan, which combines multiple loans
                            into one payment with a weighted average interest
                            rate. Private loans can be refinanced into a new
                            loan with a single interest rate. Refinancing
                            (private) is different from consolidation (federal)
                            and is based on creditworthiness.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            What happens if I miss a payment?
                        </AccordionTrigger>
                        <AccordionContent>
                            Missing a payment can result in late fees and
                            negative marks on your credit report (typically
                            after 90 days for federal loans, but sooner for
                            private loans). If you are struggling, contact your
                            servicer immediately to discuss deferment,
                            forbearance, or income-driven repayment options.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            Does debt forgiveness apply to private loans?
                        </AccordionTrigger>
                        <AccordionContent>
                            Typically, no. Federal loan forgiveness programs
                            like PSLF or Teacher Loan Forgiveness apply only to
                            qualifying federal loans. Private lenders
                            technically can forgive debt, but it is extremely
                            rare and usually only happens in cases of severe
                            disability or death, varying by lender policy.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
