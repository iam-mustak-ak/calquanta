"use client";

import { Clock, History, RotateCcw, Target } from "@/components/content-icons";
import Link from "next/link";
import { memo } from "react";

export const TimeCalculatorContent = memo(function TimeCalculatorContent() {
    return (
        <section className="cq-content">
            <div className="text-left">
                <header className="mb-10">
                    <h2 className="cq-heading mb-4">
                        Mastering Time Operations
                    </h2>
                    <p className="text-lg text-cq-text-muted font-medium leading-relaxed">
                        Calculating time can be surprisingly complex. Unlike
                        base-10 mathematics, time operates in base-60 (minutes,
                        seconds) and base-24 (hours). Our Time Calculator acts
                        as a robust math engine, shifting the burden of
                        hexadecimal carries into instantaneous calculations.
                    </p>
                </header>

                <div className="space-y-12">
                    <article>
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <History className="w-6 h-6 text-brand" />
                            Calculating Time Differences
                        </h3>
                        <p className="text-cq-text-muted mb-4 leading-relaxed font-medium">
                            The &quot;Time Difference&quot; mode is vital for
                            payroll calculations, time tracking, and estimating
                            driving durations. Simply input your start time and
                            end time (in either 12-hour or 24-hour format), and
                            the engine will instantly map the displacement.
                        </p>
                        <div className="cq-callout font-mono text-sm leading-relaxed text-cq-text">
                            <strong>Scenario:</strong> You clocked in at 08:15
                            AM and clocked out at 04:50 PM.
                            <br />
                            <span className="text-emerald-700 font-black">
                                Engine Output:
                            </span>{" "}
                            8 hours, 35 minutes.
                        </div>
                    </article>

                    <article>
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <Clock className="w-6 h-6 text-brand" />
                            Adding & Subtracting Time
                        </h3>
                        <p className="text-cq-text-muted mb-4 leading-relaxed font-medium">
                            Need to know exactly what time to leave your house
                            if your flight departs at 8:00 PM, requires a 2-hour
                            security check, and a 45-minute drive? Switch to the
                            &quot;Add / Subtract&quot; mode. Base your time at
                            08:00 PM, and subtract 2 hours and 45 minutes.
                        </p>
                        <div className="cq-callout font-mono text-sm leading-relaxed text-cq-text">
                            <strong>Operation:</strong> 08:00 PM minus 2h 45m.
                            <br />
                            <span className="text-emerald-700 font-black">
                                Engine Output:
                            </span>{" "}
                            05:15 PM (17:15).
                        </div>
                    </article>

                    <article className="border-t border-cq-border pt-10">
                        <h3 className="cq-subheading mb-3 flex items-center gap-2">
                            <Target className="w-6 h-6 text-brand" />
                            Why is Time Math Difficult?
                        </h3>
                        <p className="text-cq-text-muted mb-6 leading-relaxed font-medium">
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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Link
                                href="/tools/date-duration-calculator"
                                className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                            >
                                <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                    <History className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                        Date Duration Calculator
                                    </h4>
                                    <p className="text-sm text-cq-text-muted font-medium">
                                        Calculate days, months, and years
                                        between two calendar dates.
                                    </p>
                                </div>
                            </Link>
                            <Link
                                href="/tools/age-calculator"
                                className="cq-callout flex items-center gap-4 hover:bg-cq-bg-subtle transition-colors group"
                            >
                                <div className="cq-tool-tile w-12 h-12 flex items-center justify-center shrink-0">
                                    <RotateCcw className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-cq-text mb-1 group-hover:text-brand transition-colors">
                                        Age Calculator
                                    </h4>
                                    <p className="text-sm text-cq-text-muted font-medium">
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
