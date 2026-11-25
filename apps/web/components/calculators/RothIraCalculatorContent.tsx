import { History, Info, Landmark, Lightbulb, ShieldCheck } from "@/components/content-icons";

export function RothIraCalculatorContent() {
    return (
        <div className="cq-content">
            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    What is a Roth IRA?
                </h2>
                <div className="cq-prose">
                    <p className="text-lg leading-relaxed">
                        A <strong>Roth IRA</strong> is a tax-advantaged individual retirement
                        account that allows you to contribute after-tax dollars.
                        The primary benefit is that your money grows tax-free,
                        and you can withdraw it tax-free after age 59½, provided
                        you&apos;ve held the account for at least five years.
                    </p>
                    <p>
                        Named after Senator William Roth, these accounts were
                        established in 1997 and have become a favorite for
                        younger investors or those who expect to be in a higher
                        tax bracket when they retire.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6 text-brand">
                        <History className="w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        Early Withdrawals
                    </h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        Unlike a 401(k) or Traditional IRA, you can withdraw
                        your <strong>contributions</strong> (but not earnings) from a Roth
                        IRA at any time, for any reason, without taxes or
                        penalties.
                    </p>
                </div>
                <div className="cq-callout">
                    <div className="cq-callout-accent w-12 h-12 flex items-center justify-center mb-6 text-brand">
                        <Landmark className="w-6 h-6" />
                    </div>
                    <h3 className="cq-subheading mb-3">No RMDs</h3>
                    <p className="text-sm text-cq-text-muted leading-relaxed">
                        Roth IRAs do not have Required Minimum Distributions
                        (RMDs) during the owner&apos;s lifetime. You can leave
                        the money to grow as long as you want.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4 flex items-center gap-3">
                    <Info className="w-6 h-6 text-brand" />
                    Rules and Limits (2026)
                </h2>
                <div className="cq-prose">
                    <ul className="list-disc pl-6 space-y-3">
                        <li>
                            <strong>Contribution Limit:</strong> For 2026, you
                            can contribute up to <strong>$7,500</strong> ($8,600 if you are
                            age 50 or older). The combined contribution to traditional and Roth IRAs is also limited by eligible earned income.
                        </li>
                        <li>
                            <strong>Income Limits:</strong> Your ability to
                            contribute to a Roth IRA &quot;phases out&quot;
                            based on your Modified Adjusted Gross Income (MAGI).
                            For 2026, the phase-out starts at <strong>$153,000</strong> for
                            single filers and <strong>$242,000</strong> for married couples
                            filing jointly.
                        </li>
                        <li>
                            <strong>Backdoor Roth:</strong> If your income
                            exceeds the limits, you may still be able to use a
                            &quot;Backdoor Roth&quot; strategy by contributing
                            to a Traditional IRA and then converting it to a
                            Roth.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Roth vs. Traditional IRA
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 bg-blue-500/5 border border-blue-500/10 rounded-cq-lg">
                        <h3 className="font-black text-blue-600 uppercase tracking-widest text-sm mb-4">
                            Roth IRA
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-cq-text-muted">
                                    Tax-free growth & withdrawals
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-cq-text-muted">
                                    No RMDs (keep money in longer)
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ❌{" "}
                                <span className="text-cq-text-muted">
                                    No tax deduction today
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div className="p-8 bg-slate-500/5 border border-slate-500/10 rounded-cq-lg">
                        <h3 className="font-black text-cq-text-muted uppercase tracking-widest text-sm mb-4">
                            Traditional IRA
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-cq-text-muted">
                                    Immediate tax deduction
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-cq-text-muted">
                                    Lower your taxable income today
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ❌{" "}
                                <span className="text-cq-text-muted">
                                    Withdrawals taxed as income
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="cq-heading mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="content-faq w-full">
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            Can I have both a Roth IRA and a 401(k)?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Yes! You can contribute to both an
                            employer-sponsored 401(k) and an individual Roth
                            IRA. However, your total IRA contributions
                            (Traditional + Roth combined) cannot exceed the
                            annual limit.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            Is there an age limit to contribute?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            No. As long as you (or your spouse if filing
                            jointly) have earned income, you can contribute to a
                            Roth IRA regardless of your age.
                        </div>
                    </details>
                    <details className="content-faq-item">
                        <summary className="content-faq-question text-left py-4 hover:no-underline font-bold">
                            What counts as &quot;Earned Income&quot;?
                        </summary>
                        <div className="content-faq-answer text-cq-text-muted leading-relaxed">
                            Earned income includes wages, salaries, tips,
                            professional fees, and bonuses. It does not include
                            interest, dividends, Social Security benefits, or
                            pension income.
                        </div>
                    </details>
                </div>
            </section>

            <section className="cq-callout-accent p-8 text-center sm:p-12">
                <h2 className="cq-heading mb-4">
                    Secure Your Retirement
                </h2>
                <p className="text-lg text-cq-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                    The best time to start was yesterday. The second best time
                    is now. Use our calculator to plan for a tax-free future and
                    watch your wealth compound.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <ShieldCheck className="w-4 h-4 text-brand" />
                        Tax-Free Growth
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-cq-bg rounded-cq-lg font-bold text-sm border border-cq-blue/15 italic">
                        <Lightbulb className="w-4 h-4 text-brand" />
                        Smart Planning
                    </span>
                </div>
            </section>
            <p className="text-sm">2026 figures checked on <time dateTime="2026-11-08">November 8, 2026</time>. Source: <a className="text-brand underline" href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500">IRS 2026 IRA limits and income ranges</a>. Results remain estimates based on the assumptions shown.</p>
        </div>
    );
}
