import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";

export function DateDurationContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    About Date Duration
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        The Date Duration Calculator is a versatile tool
                        designed to measure the precise amount of time between
                        any two dates. Whether you are planning a project,
                        tracking a milestone, or counting the days until a
                        special event, this tool provides a comprehensive
                        breakdown.
                    </p>
                    <p>
                        Our calculator goes beyond simple day counting by
                        providing a human-readable format (years, months, weeks,
                        and days) as well as total counts for different units of
                        time.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Calculation Methods
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                            Standard Difference
                        </h3>
                        <p className="text-sm">
                            Calculates the time elapsed from the start date to
                            the end date. The end date itself is typically not
                            counted as a full elapsed day unless specified.
                        </p>
                    </div>
                    <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                            Inclusive Counting
                        </h3>
                        <p className="text-sm">
                            If you enable &quot;Include end date&quot;, the tool
                            adds one extra day to the calculation. This is
                            common in project management where both the start
                            and end dates are workdays.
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
                            How are months calculated?
                        </AccordionTrigger>
                        <AccordionContent>
                            Months are calculated based on calendar dates, not a
                            fixed 30-day average. For example, from February 1st
                            to March 1st is exactly 1 month, regardless of
                            whether it&apos;s a leap year.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Is leap year accounted for?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes, our calculator uses the standard Gregorian
                            calendar rules. It accurately accounts for leap
                            years (February 29th) when calculating durations
                            spanning multiple years.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            What is the maximum date range?
                        </AccordionTrigger>
                        <AccordionContent>
                            You can calculate durations for dates thousands of
                            years in the past or future. However, keep in mind
                            that historical calendar systems varied before the
                            adoption of the Gregorian calendar.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
        </div>
    );
}
