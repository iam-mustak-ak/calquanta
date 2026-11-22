"use client";

import { useEffect, useState } from "react";
import { countBusinessDays } from "@workspace/date-time-engines";
import { BigResult, CHECKBOX_CLASS, Field, INPUT_CLASS, Panel, ResultPanel, StatList, ToolFrame, useToday } from "@/components/tools/ToolUi";
import { addDaysIso, daysBetween, formatIso } from "@/lib/date-utils";
import { upcomingEvents } from "@/lib/holidays";

function monthsAndDays(from: string, to: string) {
    const [fy, fm, fd] = from.split("-").map(Number) as [number, number, number];
    const [ty, tm, td] = to.split("-").map(Number) as [number, number, number];
    let months = (ty - fy) * 12 + (tm - fm);
    if (td < fd) months -= 1;
    const anchor = new Date(Date.UTC(fy, fm - 1 + months, 1));
    // Clamp to month end so Jan 31 + 1 month is Feb 28/29.
    const lastDay = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + 1, 0)).getUTCDate();
    anchor.setUTCDate(Math.min(fd, lastDay));
    const days = Math.round((Date.parse(`${to}T00:00:00Z`) - anchor.getTime()) / 86_400_000);
    return { months, days };
}

function useCountdown(target: string | null) {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        const tick = () => setNow(Date.now());
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);
    if (!target || now === null) return null;
    const [y, m, d] = target.split("-").map(Number) as [number, number, number];
    const diff = new Date(y, m - 1, d).getTime() - now; // local midnight at the start of the target day
    if (diff <= 0) return null;
    const s = Math.floor(diff / 1000);
    return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

export function DaysUntilCalculator() {
    const today = useToday();
    const [target, setTarget] = useState("");
    const [includeEnd, setIncludeEnd] = useState(false);
    const events = today ? upcomingEvents(today) : [];
    const effectiveTarget = target || events.find((e) => e.name === "Christmas")?.date || null;
    const raw = today && effectiveTarget ? daysBetween(today, effectiveTarget) : null;
    const future = raw !== null && raw >= 0;
    const total = raw === null ? null : Math.abs(raw) + (includeEnd && future ? 1 : 0);
    const md = raw !== null && today && effectiveTarget ? (future ? monthsAndDays(today, effectiveTarget) : monthsAndDays(effectiveTarget, today)) : null;
    const business =
        today && effectiveTarget && future && raw! > 0
            ? countBusinessDays(addDaysIso(today, 1)!, effectiveTarget, { includeStart: true, includeEnd: false, excludeUsHolidays: false })
            : null;
    const countdown = useCountdown(future ? effectiveTarget : null);
    const eventName = events.find((e) => e.date === effectiveTarget)?.name;

    return (
        <ToolFrame
            title="Days Until Calculator"
            intro="Count how many days are left until any date, or how many days have passed since one. Pick a holiday or enter your own date for a live countdown in days, weeks, months and business days."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Count down to">
                        <input type="date" value={effectiveTarget ?? ""} onChange={(e) => setTarget(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={includeEnd} onChange={(e) => setIncludeEnd(e.target.checked)} className={CHECKBOX_CLASS} />
                        Include the target day in the count
                    </label>
                    {events.length > 0 && (
                        <div>
                            <p className="mb-2 text-sm font-semibold">Popular countdowns</p>
                            <div className="flex flex-wrap gap-2">
                                {events.map((event) => (
                                    <button
                                        key={event.name}
                                        type="button"
                                        onClick={() => setTarget(event.date)}
                                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                            effectiveTarget === event.date ? "border-brand bg-brand text-white" : "border-slate-200 hover:border-brand dark:border-slate-700"
                                        }`}
                                    >
                                        {event.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </Panel>

                <ResultPanel>
                    <BigResult
                        label={future ? `Days until ${eventName ?? formatIso(effectiveTarget, "medium")}` : "Days since"}
                        value={total === null ? "—" : `${total.toLocaleString("en-US")} ${total === 1 ? "day" : "days"}`}
                        note={effectiveTarget ? formatIso(effectiveTarget) : undefined}
                    />
                    {countdown && (
                        <div className="grid grid-cols-4 gap-2 text-center" aria-hidden="true">
                            {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
                                <div key={unit} className="rounded-xl bg-white p-2 dark:bg-slate-900">
                                    <p className="text-2xl font-extrabold tabular-nums">{countdown[unit]}</p>
                                    <p className="text-xs uppercase text-slate-500">{unit}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    {total !== null && md && (
                        <StatList
                            items={[
                                { label: "Weeks and days", value: `${Math.floor(total / 7)} weeks ${total % 7} days` },
                                { label: "Months and days", value: `${md.months} months ${md.days} days` },
                                { label: "Hours", value: (total * 24).toLocaleString("en-US") },
                                ...(business ? [{ label: "Weekdays left before the date", value: business.businessDays.toLocaleString("en-US") }] : []),
                            ]}
                        />
                    )}
                    {raw === 0 && <p className="font-semibold">That&apos;s today!</p>}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
