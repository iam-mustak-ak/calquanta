import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function Retirement401kCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Secure Your Golden Years
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        A 401(k) is one of the most powerful tools available for
                        building retirement wealth, thanks to its tax advantages
                        and potential employer matching. However, understanding
                        how your current contributions translate into future
                        income can be complex. Our **401(k) Retirement
                        Calculator** projects your account growth over time,
                        helping you determine if you are on track to retire
                        comfortably or if you need to adjust your savings rate.
                    </p>
                    <p>
                        The magic of a 401(k) lies in compound interest and tax
                        deferral. By contributing pre-tax dollars, you lower
                        your current taxable income while allowing your
                        investments to grow tax-free until withdrawal.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Features of a 401(k)
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Employer Match: Free Money
                        </h3>
                        <p>
                            Many employers match a percentage of your
                            contributions, often 50% or 100% up to a certain
                            limit (e.g., 3-6% of salary). This is essentially an
                            immediate 50-100% return on your investment.
                            **Always** contribute at least enough to get the
                            full match.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Contribution Limits
                        </h3>
                        <p>
                            The IRS sets annual contribution limits for 401(k)
                            plans. For 2026, the limit is $24,500 for employees
                            under 50. Those aged 50 and older can make
                            additional &quot;catch-up&quot; contributions of
                            $8,000, totaling $32,500. For ages 60–63, a higher
                            $11,250 catch-up can apply, for a total of $35,750.
                            The projection does not enforce annual IRS caps;
                            choose a contribution amount consistent with your plan and eligibility.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Tax Advantages
                        </h3>
                        <p>
                            Traditional 401(k) contributions are tax-deductible,
                            reducing your tax bill today. You only pay taxes
                            when you withdraw the money in retirement. Roth
                            401(k)s function differently: you pay tax now, but
                            qualified withdrawals are 100% tax-free.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Vesting Schedules
                        </h3>
                        <p>
                            Employer matching funds often vest over time. If you
                            leave your job before being fully vested, you keep
                            your own contributions but may forfeit some or all
                            of the employer match. Check your plan document for
                            details.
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
                            How much should I contribute to my 401(k)?
                        </AccordionTrigger>
                        <AccordionContent>
                            Financial experts generally recommend saving 15% of
                            your gross income for retirement. If that is not
                            possible yet, start by contributing enough to get
                            your full employer match, then increase your
                            contribution rate by 1% each year or whenever you
                            get a raise.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What happens to my 401(k) if I change jobs?
                        </AccordionTrigger>
                        <AccordionContent>
                            You have four main options: 1. Leave it in your old
                            employer&apos;s plan (if allowed). 2. Roll it over
                            into your new employer&apos;s 401(k). 3. Roll it
                            over into an IRA (Individual Retirement Account),
                            offering more investment choices. 4. Cash it out
                            (strongly discouraged due to taxes and penalties).
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            Can I withdraw money before retirement?
                        </AccordionTrigger>
                        <AccordionContent>
                            Generally, withdrawing funds before age 59&frac12;
                            triggers a 10% early withdrawal penalty plus income
                            taxes. Some exceptions apply for hardships, or you
                            might consider a 401(k) loan, though this risks your
                            retirement security.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            What annual return should I expect?
                        </AccordionTrigger>
                        <AccordionContent>
                            Historically, the stock market (S&amp;P 500) has
                            returned about 10% annually before inflation. A
                            diversified portfolio often assumes a conservative
                            estimate of 6-8% annual growth for long-term
                            planning purposes.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            <p className="text-sm">2026 figures checked on <time dateTime="2026-11-08">November 8, 2026</time>. Source: <a className="text-brand underline" href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500">IRS 2026 retirement contribution limits</a>. Results remain estimates based on the assumptions shown.</p>
        </div>
    );
}
