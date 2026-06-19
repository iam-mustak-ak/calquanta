import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function MortgageCalculatorContent({ stateName }: { stateName?: string } = {}) {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stateName ? `${stateName} Mortgage Payment Estimator` : "Comprehensive Mortgage Payment Estimator"}
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Searching for your dream home is exciting, but
                        understanding the financial commitment is essential. A
                        mortgage is likely the largest debt you will ever take
                        on, and the monthly payment involves more than just
                        paying back the loan. Our {stateName ? `**${stateName} Mortgage Calculator**` : "**Mortgage Calculator**"} is
                        designed to give you a complete picture of your monthly
                        housing costs {stateName ? `in ${stateName} ` : ""}by factoring in Principal, Interest,
                        Taxes, and Insurance (PITI).
                    </p>
                    <p>
                        Whether you act as a first-time homebuyer trying to
                        determine your budget {stateName ? `in ${stateName} ` : ""}or a seasoned investor looking to
                        refinance, this tool provides the precision you need. By
                        adjusting variables such as the down payment, interest
                        rate, and loan term, you can instantly see how these
                        changes impact your monthly obligation and the total
                        interest you will pay over the life of the loan.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    How This {stateName ? `${stateName} ` : ""}Mortgage Calculator Works
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        To provide an accurate estimate, our calculator breaks
                        down your mortgage payment into its four key components,
                        often referred to as PITI:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>
                            <strong>Principal:</strong> This is the portion of
                            your payment that goes directly toward paying down
                            the loan balance. In the early years of a mortgage,
                            this amount is small, but it grows over time as you
                            pay off interest.
                        </li>
                        <li>
                            <strong>Interest:</strong> This is the cost of
                            borrowing money from the lender. The interest rate
                            you secure greatly affects your monthly payment and
                            the total cost of the home. In the beginning, the
                            majority of your payment goes toward interest.
                        </li>
                        <li>
                            <strong>Taxes:</strong> Property taxes are collected
                            by your local government{stateName ? ` in ${stateName}` : ""} to fund schools, roads, and
                            other public services. These are typically estimated
                            as an annual percentage of the home&apos;s value and
                            paid monthly into an escrow account.
                        </li>
                        <li>
                            <strong>Insurance:</strong> Homeowners insurance
                            protects your property against damage from events
                            like fire or theft. Lenders require this coverage.
                            If your down payment is less than 20%, you may also
                            need to pay Private Mortgage Insurance (PMI), which
                            protects the lender.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Why Use a {stateName ? `${stateName} ` : ""}Mortgage Calculator?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Using a mortgage calculator before you start house
                        hunting can save you time, money, and stress. Here are
                        several ways it benefits your home buying journey:
                    </p>
                    <ol className="list-decimal pl-6 space-y-3">
                        <li>
                            <strong>Determine Affordability:</strong> It helps
                            you set a realistic price range. By inputting your
                            income and debts, you can see if the estimated
                            monthly payment fits comfortably within your budget
                            (typically recommended to be no more than 28% of
                            your gross monthly income).
                        </li>
                        <li>
                            <strong>Compare Loan Scenarios:</strong> You can
                            easily compare different loan terms (e.g., 15-year
                            vs. 30-year) to see how they affect your monthly
                            payment and total interest. A 15-year loan saves
                            interest but has higher monthly payments.
                        </li>
                        <li>
                            <strong>Estimate Down Payment Impact:</strong> See
                            how increasing your down payment lowers your monthly
                            payment and potentially eliminates the need for PMI,
                            saving you hundreds of dollars a month.
                        </li>
                        <li>
                            <strong>Detailed Amortization Schedule:</strong> Our
                            tool provides a full amortization schedule, showing
                            exactly how much principal and interest you pay each
                            month and year, visualizing your path to becoming
                            mortgage-free.
                        </li>
                    </ol>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Understanding Mortgage Terms
                </h2>
                <div className="grid md:grid-cols-2 gap-8 prose dark:prose-invert max-w-none">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Amortization
                        </h3>
                        <p>
                            Amortization is the process of paying off a debt
                            over time through regular payments. A portion of
                            each payment goes toward interest and a portion
                            toward principal. An{" "}
                            <strong>amortization schedule</strong>
                            shows this breakdown for every payment over the loan
                            term.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">Equity</h3>
                        <p>
                            Equity is the difference between your home&apos;s
                            market value and the outstanding balance of your
                            mortgage. As you pay down principal and as your home
                            value increases, your equity grows. This is a key
                            way to build wealth through real estate.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            PMI (Private Mortgage Insurance)
                        </h3>
                        <p>
                            PMI is usually required if you put down less than
                            20% of the home&apos;s purchase price. It protects
                            the lender if you default. Once you reach 20%
                            equity, you can usually request to have PMI removed.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3">
                            Escrow Account
                        </h3>
                        <p>
                            An account held by the lender where they deposit a
                            portion of your monthly payment to pay for property
                            taxes and homeowners insurance on your behalf when
                            they are due.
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
                            How is the monthly mortgage payment calculated?
                        </AccordionTrigger>
                        <AccordionContent>
                            We use the standard amortization formula to
                            calculate the principal and interest portion of your
                            payment. We then add estimated monthly property
                            taxes, homeowners insurance, and any HOA fees or PMI
                            to give you a total monthly payment estimate.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            What is PMI and do I need to pay it?
                        </AccordionTrigger>
                        <AccordionContent>
                            PMI (Private Mortgage Insurance) is typically
                            required by lenders if your down payment is less
                            than 20% of the home&apos;s purchase price. It
                            protects the lender in case you default. Once you
                            build 20% equity in your home, you can typically
                            request to cancel PMI.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            How do interest rates affect my mortgage?
                        </AccordionTrigger>
                        <AccordionContent>
                            Even a small difference in interest rates can
                            significantly impact your monthly payment and the
                            total interest paid over the life of the loan. A
                            lower rate reduces both your monthly obligation and
                            the total cost of borrowing.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            Should I choose a 15-year or 30-year term?
                        </AccordionTrigger>
                        <AccordionContent>
                            A 30-year term offers lower monthly payments but
                            results in paying more interest over time. A 15-year
                            term has higher monthly payments but allows you to
                            pay off the debt faster and save significantly on
                            interest.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            Do I need a 20% down payment?
                        </AccordionTrigger>
                        <AccordionContent>
                            No, you don&apos;t always need 20% down. Many
                            conventional loans allow as little as 3% down, and
                            FHA loans allow 3.5%. However, putting less than 20%
                            down often triggers the requirement for Private
                            Mortgage Insurance (PMI), which increases your
                            monthly cost.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
