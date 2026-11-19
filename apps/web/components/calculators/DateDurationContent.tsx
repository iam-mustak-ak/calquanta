import Link from "next/link";

export function DateDurationContent() {
    return (
        <div className="cq-content">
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
                    <p>
                        To find a future or past date, use the <Link className="text-brand underline" href="/tools/date-calculator">Date Calculator</Link>.
                    </p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading">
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
                <h2 className="cq-heading">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            How are months calculated?
                        </summary>
                        <div className="content-faq-answer">
                            Months are calculated based on calendar dates, not a
                            fixed 30-day average. For example, from February 1st
                            to March 1st is exactly 1 month, regardless of
                            whether it&apos;s a leap year.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            Is leap year accounted for?
                        </summary>
                        <div className="content-faq-answer">
                            Yes, our calculator uses the standard Gregorian
                            calendar rules. It accurately accounts for leap
                            years (February 29th) when calculating durations
                            spanning multiple years.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question">
                            What is the maximum date range?
                        </summary>
                        <div className="content-faq-answer">
                            You can calculate durations for dates thousands of
                            years in the past or future. However, keep in mind
                            that historical calendar systems varied before the
                            adoption of the Gregorian calendar.
                        </div>
                    </details>
                </div>
            </section>
        </div>
    );
}
