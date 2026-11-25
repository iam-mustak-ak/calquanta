"use client";

import { CalendarDays, HelpCircle, Lightbulb } from "@/components/content-icons";
import Link from "next/link";
import { memo } from "react";

export const DayOfWeekCalculatorContent = memo(
    function DayOfWeekCalculatorContent() {
        return (
            <section className="cq-content">
                <div className="text-left">
                    <header className="mb-10">
                        <h2 className="cq-heading mb-4">
                            Understanding Day Calculation Formulas
                        </h2>
                        <p className="text-lg text-cq-text-muted font-medium leading-relaxed">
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
                            <h3 className="cq-subheading mb-3 flex items-center gap-2">
                                <Lightbulb className="w-6 h-6 text-brand" />
                                How Do Computers Calculate The Day?
                            </h3>
                            <p className="text-cq-text-muted mb-6 leading-relaxed font-medium">
                                The most famous mathematical formula to solve
                                this is called
                                <strong className="text-cq-text font-bold ml-1">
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
                            <h3 className="cq-subheading mb-3 flex items-center gap-2">
                                <HelpCircle className="w-6 h-6 text-brand" />
                                Why Is 1582 Often Ignored?
                            </h3>
                            <p className="text-cq-text-muted mb-6 leading-relaxed font-medium">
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

                        <article className="border-t border-cq-border pt-10">
                            <h3 className="cq-subheading mb-3 flex items-center gap-2">
                                <CalendarDays className="w-6 h-6 text-brand" />
                                Complete Your Toolkit
                            </h3>
                            <p className="text-cq-text-muted mb-6 leading-relaxed font-medium">
                                If you are doing heavy calendar math,
                                calculating single days is just one part of the
                                timeline.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Link
                                    href="/tools/date-calculator"
                                    className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                                >
                                    <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                        <CalendarDays className="w-6 h-6 text-brand" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                            Date Calculator
                                        </h4>
                                        <p className="text-sm text-cq-text-muted font-medium">
                                            Shift exact years, months, and days
                                            into the future.
                                        </p>
                                    </div>
                                </Link>
                                <Link
                                    href="/tools/date-duration-calculator"
                                    className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                                >
                                    <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                        <CalendarDays className="w-6 h-6 text-brand" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                            Duration Calculator
                                        </h4>
                                        <p className="text-sm text-cq-text-muted font-medium">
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
