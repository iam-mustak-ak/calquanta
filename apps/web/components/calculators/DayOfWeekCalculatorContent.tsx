"use client";

import { CalendarDays, HelpCircle, Lightbulb } from "lucide-react";
import Link from "next/link";
import { memo } from "react";

export const DayOfWeekCalculatorContent = memo(
    function DayOfWeekCalculatorContent() {
        return (
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-700 dark:text-slate-300">
                <div className="mt-16 bg-white dark:bg-[#0b131e] rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-800 text-left">
                    <header className="mb-10">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                            Understanding Day Calculation Formulas
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                            Have you ever wondered what day of the week you were
                            born on, or what day of the week the Declaration of
                            Independence was signed? Identifying the weekday
                            from raw numerical calendar strings relies on
                            mathematical algorithms capable of factoring in the
                            400-year cycle of the Gregorian calendar.
                        </p>
                    </header>

                    <div className="space-y-12">
                        <article>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Lightbulb className="w-6 h-6 text-brand" />
                                How Do Computers Calculate The Day?
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">
                                The most famous mathematical formula to solve
                                this is called
                                <strong className="text-slate-900 dark:text-white font-bold ml-1">
                                    Zeller&apos;s Congruence
                                </strong>
                                . Created by Christian Zeller in 1882, it
                                calculates the day of the week directly based on
                                the day, month, and year natively while shifting
                                leap year variances into March. However, modern
                                devices use more robust epoch-timestamp
                                conversions (such as UNIX time) to plot days
                                relative to a zero-point in the 1970s.
                            </p>
                        </article>

                        <article>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <HelpCircle className="w-6 h-6 text-brand" />
                                Why Is 1582 Often Ignored?
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">
                                If you calculate a date in the 1300s, it may
                                feel historically incorrect. This is because the
                                current calendar—the Gregorian—was not
                                introduced until October 1582 under Pope Gregory
                                XIII. Before this, the Julian calendar was used,
                                which had slightly different leap year rules
                                that slowly knocked the seasons out of
                                alignment. Most modern computational systems run
                                a &quot;Proleptic Gregorian Calendar,&quot;
                                meaning they just blindly extrapolate our
                                current calendar rules backward throughout
                                infinite time mathematically, bypassing the
                                historical reality.
                            </p>
                        </article>

                        <article className="border-t border-slate-100 dark:border-slate-800 pt-10">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <CalendarDays className="w-6 h-6 text-brand" />
                                Complete Your Toolkit
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">
                                If you are doing heavy calendar math,
                                calculating single days is just one part of the
                                timeline.
                            </p>

                            <div className="grid md:grid-cols-2 gap-6">
                                <Link
                                    href="/tools/date-calculator"
                                    className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                                >
                                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                        <CalendarDays className="w-6 h-6 text-brand" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                            Date Calculator
                                        </h4>
                                        <p className="text-sm text-slate-500 font-medium">
                                            Shift exact years, months, and days
                                            into the future.
                                        </p>
                                    </div>
                                </Link>
                                <Link
                                    href="/tools/date-duration-calculator"
                                    className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800 group"
                                >
                                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                                        <CalendarDays className="w-6 h-6 text-brand" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand transition-colors">
                                            Duration Calculator
                                        </h4>
                                        <p className="text-sm text-slate-500 font-medium">
                                            Find the gap between two calendar
                                            dates.
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        );
    },
);
