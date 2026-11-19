"use client";

import { Calendar, CalendarClock, History, Target } from "@/components/content-icons";
import Link from "next/link";
import { memo } from "react";

export const DateCalculatorContent = memo(function DateCalculatorContent() {
    return (
        <section className="cq-content">
            <div className="mt-16 bg-white dark:bg-[#0b131e] rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-800 text-left">
                <header className="mb-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                        Calculating Future and Past Calendars
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                        Adding days together sounds simple, until you introduce
                        the chaos of the Gregorian calendar. Months have
                        irregular days (28, 29, 30, 31). Leap years occur every
                        4 years (mostly). Our Date Calculator isolates you from
                        calendar arithmetic, providing perfect timeline
                        projections.
                    </p>
                </header>

                <div className="space-y-12">
                    <article>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                            Example: 60 calendar days from January 1, 2027
                        </h3>
                        <p>
                            Enter January 1, 2027, select Add Time, and choose the 60 days shortcut. The result is Tuesday, March 2, 2027. The count starts the day after January 1 and includes weekends.
                        </p>
                    </article>
                    <article>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Target className="w-6 h-6 text-brand" />
                            Why Adding Months is Tricky
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed font-medium">
                            If you add precisely one month to January 31st, what
                            day does it land on? February doesn&apos;t have 31
                            days. Does it roll into March, or snap to February
                            28th / 29th? Standards state that it maps to the end
                            of the target month. Our calculator natively handles
                            month-end ceiling operations automatically.
                        </p>
                    </article>

                    <article>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-brand" />
                            Use Cases for Date Projection
                        </h3>
                        <ul className="space-y-4 font-medium text-slate-600 dark:text-slate-400 list-disc pl-5">
                            <li>
                                <strong className="text-slate-900 dark:text-white">
                                    Project Deadlines:
                                </strong>{" "}
                                Given a project start date and a strict
                                schedule, accurately map the exact completion
                                date out years in advance.
                            </li>
                            <li>
                                <strong className="text-slate-900 dark:text-white">
                                    Contract Renewals:
                                </strong>{" "}
                                Add 6 months, 1 year, or 3 years to calculate
                                exactly when software or housing lease
                                expirations strike without manually counting
                                days.
                            </li>
                            <li>
                                <strong className="text-slate-900 dark:text-white">
                                    Legal Timelines:
                                </strong>{" "}
                                Legal constraints often mandate waiting periods
                                (e.g., &quot;90 days after filing&quot;). Map it
                                instantly.
                            </li>
                        </ul>
                    </article>

                    <article className="border-t border-slate-100 dark:border-slate-800 pt-10">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <History className="w-6 h-6 text-brand" />
                            Complete Your Time Stack
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">
                            If you need to calculate the inverse—finding exactly
                            how many days passed between two calendar dates—you
                            need the Date Duration tool.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            <Link
                                href="/tools/date-duration-calculator"
                                className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                            >
                                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                    <CalendarClock className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                        Date Duration Tool
                                    </h4>
                                    <p className="text-sm text-slate-500 font-medium">
                                        Calculate exact days and months between
                                        two points in time.
                                    </p>
                                </div>
                            </Link>
                            <Link
                                href="/tools/time-calculator"
                                className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                            >
                                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                    <History className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                        Time Calculator
                                    </h4>
                                    <p className="text-sm text-slate-500 font-medium">
                                        Track hourly intervals across 24 hours.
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
