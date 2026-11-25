"use client";

import { Calendar, CalendarClock, History, Target } from "@/components/content-icons";
import Link from "next/link";
import { memo } from "react";

export const DateCalculatorContent = memo(function DateCalculatorContent() {
    return (
        <section className="cq-content">
            <div className="text-left">
                <header className="mb-10">
                    <h2 className="cq-heading mb-4">
                        Calculating Future and Past Calendars
                    </h2>
                    <p className="text-lg text-cq-text-muted font-medium leading-relaxed">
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
                        <h3 className="cq-subheading mb-3">
                            Example: 60 calendar days from January 1, 2027
                        </h3>
                        <p>
                            Enter January 1, 2027, select Add Time, and choose the 60 days shortcut. The result is Tuesday, March 2, 2027. The count starts the day after January 1 and includes weekends.
                        </p>
                    </article>
                    <article>
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <Target className="w-6 h-6 text-brand" />
                            Why Adding Months is Tricky
                        </h3>
                        <p className="text-cq-text-muted mb-4 leading-relaxed font-medium">
                            If you add precisely one month to January 31st, what
                            day does it land on? February doesn&apos;t have 31
                            days. Does it roll into March, or snap to February
                            28th / 29th? Standards state that it maps to the end
                            of the target month. Our calculator natively handles
                            month-end ceiling operations automatically.
                        </p>
                    </article>

                    <article>
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-brand" />
                            Use Cases for Date Projection
                        </h3>
                        <ul className="space-y-4 font-medium text-cq-text-muted list-disc pl-5">
                            <li>
                                <strong className="text-cq-text">
                                    Project Deadlines:
                                </strong>{" "}
                                Given a project start date and a strict
                                schedule, accurately map the exact completion
                                date out years in advance.
                            </li>
                            <li>
                                <strong className="text-cq-text">
                                    Contract Renewals:
                                </strong>{" "}
                                Add 6 months, 1 year, or 3 years to calculate
                                exactly when software or housing lease
                                expirations strike without manually counting
                                days.
                            </li>
                            <li>
                                <strong className="text-cq-text">
                                    Legal Timelines:
                                </strong>{" "}
                                Legal constraints often mandate waiting periods
                                (e.g., &quot;90 days after filing&quot;). Map it
                                instantly.
                            </li>
                        </ul>
                    </article>

                    <article className="border-t border-cq-border pt-10">
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <History className="w-6 h-6 text-brand" />
                            Complete Your Time Stack
                        </h3>
                        <p className="text-cq-text-muted mb-6 leading-relaxed font-medium">
                            If you need to calculate the inverse—finding exactly
                            how many days passed between two calendar dates—you
                            need the Date Duration tool.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Link
                                href="/tools/date-duration-calculator"
                                className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                            >
                                <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                    <CalendarClock className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                        Date Duration Tool
                                    </h4>
                                    <p className="text-sm text-cq-text-muted font-medium">
                                        Calculate exact days and months between
                                        two points in time.
                                    </p>
                                </div>
                            </Link>
                            <Link
                                href="/tools/time-calculator"
                                className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                            >
                                <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                    <History className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                        Time Calculator
                                    </h4>
                                    <p className="text-sm text-cq-text-muted font-medium">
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
