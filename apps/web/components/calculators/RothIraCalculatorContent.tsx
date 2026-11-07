import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { History, Info, Landmark, Lightbulb, ShieldCheck } from "lucide-react";

export function RothIraCalculatorContent() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    What is a Roth IRA?
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed">
                        A **Roth IRA** is a tax-advantaged individual retirement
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

            <div className="grid md:grid-cols-2 gap-8 py-8">
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand">
                        <History className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                        Early Withdrawals
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Unlike a 401(k) or Traditional IRA, you can withdraw
                        your **contributions** (but not earnings) from a Roth
                        IRA at any time, for any reason, without taxes or
                        penalties.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-4xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-brand/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-brand">
                        <Landmark className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">No RMDs</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Roth IRAs do not have Required Minimum Distributions
                        (RMDs) during the owner&apos;s lifetime. You can leave
                        the money to grow as long as you want.
                    </p>
                </div>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                    <Info className="w-6 h-6 text-brand" />
                    Rules and Limits (2026)
                </h2>
                <div className="prose dark:prose-invert max-w-none">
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
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Roth vs. Traditional IRA
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 bg-blue-500/5 border border-blue-500/10 rounded-3xl">
                        <h4 className="font-black text-blue-600 uppercase tracking-widest text-sm mb-4">
                            Roth IRA
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-slate-500">
                                    Tax-free growth & withdrawals
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-slate-500">
                                    No RMDs (keep money in longer)
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ❌{" "}
                                <span className="text-slate-500">
                                    No tax deduction today
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div className="p-8 bg-slate-500/5 border border-slate-500/10 rounded-3xl">
                        <h4 className="font-black text-slate-500 uppercase tracking-widest text-sm mb-4">
                            Traditional IRA
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-slate-500">
                                    Immediate tax deduction
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ✅{" "}
                                <span className="text-slate-500">
                                    Lower your taxable income today
                                </span>
                            </li>
                            <li className="flex gap-2">
                                ❌{" "}
                                <span className="text-slate-500">
                                    Withdrawals taxed as income
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Can I have both a Roth IRA and a 401(k)?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Yes! You can contribute to both an
                            employer-sponsored 401(k) and an individual Roth
                            IRA. However, your total IRA contributions
                            (Traditional + Roth combined) cannot exceed the
                            annual limit.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            Is there an age limit to contribute?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            No. As long as you (or your spouse if filing
                            jointly) have earned income, you can contribute to a
                            Roth IRA regardless of your age.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left py-4 hover:no-underline font-bold">
                            What counts as &quot;Earned Income&quot;?
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-500 leading-relaxed">
                            Earned income includes wages, salaries, tips,
                            professional fees, and bonuses. It does not include
                            interest, dividends, Social Security benefits, or
                            pension income.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>

            <section className="bg-slate-900 rounded-4xl p-10 md:p-16 text-center text-white relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-brand/5 group-hover:bg-brand/10 transition-colors duration-700"></div>
                <h2 className="text-3xl md:text-4xl font-black mb-6 relative z-10">
                    Secure Your Retirement
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
                    The best time to start was yesterday. The second best time
                    is now. Use our calculator to plan for a tax-free future and
                    watch your wealth compound.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <ShieldCheck className="w-4 h-4 text-brand" />
                        Tax-Free Growth
                    </span>
                    <span className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded-2xl font-bold text-sm border border-white/10 italic">
                        <Lightbulb className="w-4 h-4 text-brand" />
                        Smart Planning
                    </span>
                </div>
            </section>
            <p className="text-sm">2026 figures checked on <time dateTime="2026-11-08">November 8, 2026</time>. Source: <a className="text-brand underline" href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500">IRS 2026 IRA limits and income ranges</a>. Results remain estimates based on the assumptions shown.</p>
        </div>
    );
}
