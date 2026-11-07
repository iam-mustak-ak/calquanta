import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function EstateTaxCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Understanding the Federal Estate Tax
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The Federal Estate Tax is a tax on your right to
                        transfer property at your death. It consists of an
                        accounting of everything you own or have certain
                        interests in at the date of death. Fortunately, the vast
                        majority of estates do not owe any federal estate tax
                        due to the generous lifetime exemption amount.
                    </p>
                    <p>
                        Our **Estate Tax Calculator** helps you estimate your
                        gross estate value and potential tax liability. By
                        factoring in the current year&apos;s exemption limit and
                        allowable deductions, you can see if your heirs might
                        fac a tax bill or if your estate falls safely within the
                        tax-free threshold.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    What is Included in the Gross Estate?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The &quot;Gross Estate&quot; includes the fair market
                        value of all assets you own at the time of death, not
                        just cash. This typically encompasses:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            Real estate (homes, land, investment properties)
                        </li>
                        <li>Cash, bank accounts, and CDs</li>
                        <li>Stocks, bonds, and mutual funds</li>
                        <li>
                            Life insurance proceeds (if you owned the policy)
                        </li>
                        <li>Business interests and partnerships</li>
                        <li>Retirement accounts (IRAs, 401ks)</li>
                        <li>Personal property (artwork, jewelry, vehicles)</li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Key Deductions & Strategies
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Marital Deduction
                        </h3>
                        <p>
                            One of the most powerful provisions is the unlimited
                            marital deduction. You can generally leave any
                            amount of assets to your U.S. citizen spouse
                            completely tax-free. This defers the tax until the
                            surviving spouse dies.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Charitable Deduction
                        </h3>
                        <p>
                            Any assessed value of your estate that you bequeath
                            to a qualified charity is 100% deductible. This
                            reduces your taxable estate dollar-for-dollar.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Debts & Expenses
                        </h3>
                        <p>
                            Liabilities such as mortgages, credit card debt,
                            funeral expenses, and estate administration costs
                            (legal/executor fees) are deducted from the gross
                            estate before calculating the tax.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Annual Gifting
                        </h3>
                        <p>
                            You can give away a certain amount per person per
                            year (e.g., $19,000 in 2026) without it counting
                            against your lifetime exemption. This is a simple
                            way to reduce the size of your taxable estate over
                            time.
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
                            What is the current Estate Tax exemption?
                        </AccordionTrigger>
                        <AccordionContent>
                            For 2026, the federal estate tax exemption is $15
                            million per individual. For a married couple, the
                            potential combined exemption is $30 million when the
                            applicable requirements, including portability where needed, are met. Estates
                            valued below this threshold generally owe $0 in
                            federal estate taxes.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Does my state have an estate tax?
                        </AccordionTrigger>
                        <AccordionContent>
                            Possibly. While the federal exemption is high, some
                            states (like Massachusetts, Oregon, and Washington)
                            have their own estate taxes with much lower
                            exemption limits (sometimes as low as $1 million).
                            This calculator focuses on *federal* taxes.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            What is the estate tax rate?
                        </AccordionTrigger>
                        <AccordionContent>
                            The federal estate tax rate is effectively 40% on
                            taxable assets exceeding the exemption amount. It is
                            a graduated rate that starts lower, but quickly
                            reaches the 40% maximum bracket.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            Is life insurance taxable?
                        </AccordionTrigger>
                        <AccordionContent>
                            Life insurance proceeds are generally
                            income-tax-free to the beneficiary, but the *value*
                            of the death benefit is included in your gross
                            estate if you owned the policy. Setting up an
                            Irrevocable Life Insurance Trust (ILIT) can remove
                            it from your estate.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            <p className="text-sm">2026 figures checked on <time dateTime="2026-11-08">November 8, 2026</time>. Source: <a className="text-brand underline" href="https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax">IRS estate and gift tax updates</a>. Results remain estimates based on the assumptions shown.</p>
        </div>
    );
}
