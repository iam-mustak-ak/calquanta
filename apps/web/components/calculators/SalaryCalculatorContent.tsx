import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function SalaryCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Comprehensive Salary Paycheck Calculator
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Understanding your true take-home pay is crucial for
                        financial planning. While your annual salary is a
                        significant number, it doesn&apos;t reflect the actual
                        amount that lands in your bank account each payday. Our
                        **Salary Calculator** is designed to provide you with a
                        precise estimate of your net pay after federal taxes,
                        state taxes, and FICA deductions. Whether you represent
                        your income as an hourly wage, a monthly salary, or an
                        annual figure, this tool breaks down exactly where your
                        money goes.
                    </p>
                    <p>
                        By entering your gross income, filing status, and
                        location-based tax rates, you can gain clarity on your
                        **effective tax rate** and **marginal tax brackets**.
                        This knowledge empowers you to budget better, plan for
                        savings goals, and understand the impact of pre-tax
                        contributions like 401(k)s on your final paycheck.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How This Salary Calculator Works
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Our tool uses the latest tax bracket information to
                        compute your paycheck estimates. Here is a step-by-step
                        breakdown of the calculation process:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Gross Pay Calculation:</strong> First, we
                            normalize your input&mdash;whether it&apos;s hourly,
                            daily, or weekly&mdash;into an annual gross salary
                            figure. This serves as the baseline for all tax
                            computations.
                        </li>
                        <li>
                            <strong>Pre-Tax Deductions:</strong> We subtract any
                            pre-tax contributions you enter, such as traditional
                            401(k) or 403(b) contributions and health insurance
                            premiums. These reduce your **taxable income**,
                            lowering your federal and state tax liability.
                        </li>
                        <li>
                            <strong>Federal Income Tax:</strong> We apply the
                            2026 progressive federal tax brackets to your
                            taxable income. This means your income is taxed in
                            chunks at increasing rates (10%, 12%, 22%, etc.)
                            rather than a single flat rate for the entire
                            amount.
                        </li>
                        <li>
                            <strong>FICA Taxes:</strong> Social Security (6.2%)
                            and Medicare (1.45%) taxes are calculated based on
                            standard rates. We also account for the Social
                            Security wage base limit and the Additional Medicare
                            Tax for high earners.
                        </li>
                        <li>
                            <strong>State &amp; Local Taxes:</strong> Using the
                            estimated rate you provide, we calculate the state
                            and local tax burden. While this is an estimate, it
                            gives you a realistic picture of the additional
                            withholding you can expect depending on your state
                            of residence.
                        </li>
                        <li>
                            <strong>Net Pay:</strong> Finally, we subtract total
                            taxes and post-tax deductions (like Roth IRA
                            contributions) from your gross pay to arrive at your
                            &quot;Take Home&quot; pay&mdash;the money you
                            actually get to spend.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Why You Need a Paycheck Calculator
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Many professionals are surprised when their first
                        paycheck arrives and it is smaller than expected. This
                        discrepancy often leads to budgeting errors and
                        financial stress. Using a salary calculator helps you:
                    </p>
                    <ol className="list-decimal pl-6 space-y-3">
                        <li>
                            <strong>Negotiate Better Salaries:</strong> When
                            receiving a job offer, knowing the net pay helps you
                            decide if the offer meets your living expenses and
                            savings goals. A $10,000 raise might result in less
                            net cash than you think after taxes.
                        </li>
                        <li>
                            <strong>Plan for Tax Season:</strong> By seeing your
                            estimated tax withholding throughout the year, you
                            can avoid surprises when filing your annual return.
                            If you find you are under-withholding, you can
                            adjust your W-4 form with your employer.
                        </li>
                        <li>
                            <strong>Optimize Retirement Contributions:</strong>{" "}
                            Experiment with the &quot;Pre-Tax Deductions&quot;
                            field to see how increasing your 401(k) contribution
                            lowers your taxable income. You might find that
                            saving more for retirement has a smaller impact on
                            your take-home pay than you anticipated due to tax
                            savings.
                        </li>
                        <li>
                            <strong>Budget Accurate:</strong> Accurate net pay
                            estimates are the foundation of a solid monthly
                            budget. Knowing your bi-weekly or monthly income
                            down to the dollar allows you to allocate funds for
                            rent, utilities, and debt repayment with confidence.
                        </li>
                    </ol>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Understanding Tax Withholdings
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Federal Income Tax
                        </h3>
                        <p>
                            The U.S. uses a progressive tax system. This
                            doesn&apos;t mean all your money is taxed at one
                            rate. Instead, money earned up to a certain
                            threshold is taxed at 10%, money in the next bracket
                            at 12%, and so on. Your{" "}
                            <strong>marginal tax rate</strong> is the rate
                            applied to the very last dollar you earned, while
                            your
                            <strong>effective tax rate</strong> is the average
                            percentage you pay on your total income.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            FICA Taxes
                        </h3>
                        <p>
                            Federal Insurance Contributions Act (FICA) taxes
                            fund Social Security and Medicare.
                            <strong>Social Security</strong> takes 6.2% of your
                            earnings up to a specific wage base limit ($184,500
                            in 2026).
                            <strong>Medicare</strong> takes 1.45% of all
                            earnings, with no limit. High earners (single filers
                            over $200k) pay an additional 0.9% Medicare tax.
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
                            How accurate is this salary calculator?
                        </AccordionTrigger>
                        <AccordionContent>
                            This calculator provides a highly accurate estimate
                            based on 2026 federal tax brackets and standard FICA
                            rates. However, actual paychecks can vary due to
                            specific employer payroll methods, benefit
                            deductions (like health insurance), and specific
                            local taxes. It is best used for planning and
                            estimation purposes.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What is the difference between specific Gross and
                            Net Pay?
                        </AccordionTrigger>
                        <AccordionContent>
                            <strong>Gross Pay</strong> is the total amount of
                            money you earn before any deductions are taken out.
                            <strong>Net Pay</strong> (or take-home pay) is the
                            specific dollar amount that is deposited into your
                            bank account after federal taxes, state taxes,
                            Social Security, Medicare, and other deductions
                            (like 401k or health insurance) are removed.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Does this calculator include state taxes?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes, you can input an estimated state tax rate.
                            Since state income tax rules vary significantly
                            (some states have no income tax, others have
                            progressive brackets), we allow you to enter an
                            effective percentage to estimate this liability.
                            Consult your state&apos;s tax department for precise
                            rates.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            How do pre-tax deductions affect my paycheck?
                        </AccordionTrigger>
                        <AccordionContent>
                            Pre-tax deductions, such as contributions to a
                            traditional 401(k) or HSA, are subtracted from your
                            gross pay
                            <em>before</em> federal and state income taxes are
                            calculated. This lowers your total taxable income,
                            which means you pay less in income taxes, though
                            FICA taxes are usually still applied to the full
                            amount.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            Why is my paycheck different in some months?
                        </AccordionTrigger>
                        <AccordionContent>
                            If you are paid bi-weekly, you receive 26 paychecks
                            a year. This means two months out of the year you
                            will receive three paychecks instead of two.
                            Additionally, once you reach the Social Security
                            wage base limit ($184,500 for 2026), Social Security
                            tax will stop being deducted, resulting in a sudden
                            increase in your net pay for the rest of the year.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            <p className="text-sm">2026 figures checked on <time dateTime="2026-11-08">November 8, 2026</time>. Source: <a className="text-brand underline" href="https://www.irs.gov/publications/p505">IRS 2026 tax guidance</a>. Results remain estimates based on the assumptions shown.</p>
        </div>
    );
}
