"use client";

import { Clock, History, RotateCcw, Target } from "lucide-react";
import Link from "next/link";
import { memo } from "react";

export const TimeCalculatorContent = memo(function TimeCalculatorContent() {
    return (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
            <div className="mt-16 bg-white dark:bg-[#0b131e] rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-800 text-left">
                <header className="mb-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                        Mastering Time Operations
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                        Calculating time can be surprisingly complex. Unlike
                        base-10 mathematics, time operates in base-60 (minutes,
                        seconds) and base-24 (hours). Our Time Calculator acts
                        as a robust math engine, shifting the burden of
                        hexadecimal carries into instantaneous calculations.
                    </p>
                </header>

                <div className="space-y-12">
                    <article>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <History className="w-6 h-6 text-brand" />
                            Calculating Time Differences
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed font-medium">
                            The &quot;Time Difference&quot; mode is vital for
                            payroll calculations, time tracking, and estimating
                            driving durations. Simply input your start time and
                            end time (in either 12-hour or 24-hour format), and
                            the engine will instantly map the displacement.
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            <strong>Scenario:</strong> You clocked in at 08:15
                            AM and clocked out at 04:50 PM.
                            <br />
                            <span className="text-emerald-600 dark:text-emerald-400 font-black">
                                Engine Output:
                            </span>{" "}
                            8 hours, 35 minutes.
                        </div>
                    </article>

                    <article>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Clock className="w-6 h-6 text-brand" />
                            Adding & Subtracting Time
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed font-medium">
                            Need to know exactly what time to leave your house
                            if your flight departs at 8:00 PM, requires a 2-hour
                            security check, and a 45-minute drive? Switch to the
                            &quot;Add / Subtract&quot; mode. Base your time at
                            08:00 PM, and subtract 2 hours and 45 minutes.
                        </p>
                        <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            <strong>Operation:</strong> 08:00 PM minus 2h 45m.
                            <br />
                            <span className="text-emerald-600 dark:text-emerald-400 font-black">
                                Engine Output:
                            </span>{" "}
                            05:15 PM (17:15).
                        </div>
                    </article>

                    <article className="border-t border-slate-100 dark:border-slate-800 pt-10">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Target className="w-6 h-6 text-brand" />
                            Why is Time Math Difficult?
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">
                            Humans are fundamentally wired for base-10 algebra.
                            When you add 45 minutes to 30 minutes, you get 75
                            minutes—but since an hour rolls over at 60, you
                            instantly have to carry the remainder and add 1 to
                            the hours column (1 hour 15 minutes). This
                            sexagesimal (base-60) system comes from the ancient
                            Sumerians, and while it&apos;s beautiful for
                            geometry, it makes mental math slow and prone to
                            carrying errors.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            <Link
                                href="/tools/date-duration-calculator"
                                className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                            >
                                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                    <History className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                        Date Duration Calculator
                                    </h4>
                                    <p className="text-sm text-slate-500 font-medium">
                                        Calculate days, months, and years
                                        between two calendar dates.
                                    </p>
                                </div>
                            </Link>
                            <Link
                                href="/tools/age-calculator"
                                className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                            >
                                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                    <RotateCcw className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                        Age Calculator
                                    </h4>
                                    <p className="text-sm text-slate-500 font-medium">
                                        Calculate chronological age down to the
                                        day.
                                    </p>
                                </div>
                            </Link>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
});
