"use client";

import { useState } from "react";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, useToday } from "@/components/tools/ToolUi";
import { addDaysIso, formatIso } from "@/lib/date-utils";
import { estimateDueDate, pregnancyProgress, type DueDateMethod } from "@/lib/pregnancy";

const METHODS: { value: DueDateMethod; label: string; dateLabel: string }[] = [
    { value: "lmp", label: "Last period", dateLabel: "First day of your last period" },
    { value: "conception", label: "Conception date", dateLabel: "Conception date" },
    { value: "ivf3", label: "IVF day-3 transfer", dateLabel: "Embryo transfer date" },
    { value: "ivf5", label: "IVF day-5 transfer", dateLabel: "Embryo transfer date" },
];

export function PregnancyDueDateCalculator() {
    const today = useToday();
    const [method, setMethod] = useState<DueDateMethod>("lmp");
    const [date, setDate] = useState("");
    const [cycle, setCycle] = useState("28");

    const cycleLength = num(cycle);
    const cycleValid = cycleLength !== null && cycleLength >= 20 && cycleLength <= 45 && Number.isInteger(cycleLength);
    const effectiveDate = date || (today ? addDaysIso(today, -56) : null); // default: 8 weeks ago
    const dueDate = effectiveDate && (method !== "lmp" || cycleValid) ? estimateDueDate(method, effectiveDate, cycleLength ?? 28) : null;
    const progress = dueDate ? pregnancyProgress(dueDate, today) : null;
    const current = METHODS.find((m) => m.value === method)!;

    return (
        <ToolFrame
            title="Pregnancy Due Date Calculator"
            intro="Estimate your baby's due date from your last period, conception date or IVF transfer date. See how far along you are, your trimester and key pregnancy milestones."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented name="due-method" legend="Calculate from" value={method} options={METHODS} onChange={setMethod} />
                    <Field label={current.dateLabel}>
                        <input type="date" value={effectiveDate ?? ""} onChange={(e) => setDate(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                    {method === "lmp" && (
                        <Field label="Average cycle length (days)" hint="Between 20 and 45 days. 28 is typical.">
                            <NumberInput value={cycle} onChange={setCycle} min={20} max={45} step={1} />
                        </Field>
                    )}
                    {method === "lmp" && !cycleValid && <p className="text-sm text-red-600">Enter a whole number of days from 20 to 45.</p>}
                </Panel>

                <ResultPanel>
                    <BigResult
                        label="Estimated due date"
                        value={formatIso(dueDate)}
                        note={progress?.daysToGo != null && progress.daysToGo >= 0 ? `${progress.daysToGo} days to go` : undefined}
                    />
                    {progress && (
                        <StatList
                            items={[
                                {
                                    label: "How far along today",
                                    value: progress.gestationalDays !== null ? `${progress.weeks} weeks ${progress.days} days` : "—",
                                },
                                { label: "Trimester", value: progress.trimester ? ["First", "Second", "Third"][progress.trimester - 1] : "—" },
                                { label: "Estimated conception", value: formatIso(progress.conception, "medium") },
                                { label: "Gestational age counted from", value: formatIso(progress.datingStart, "medium") },
                            ]}
                        />
                    )}
                </ResultPanel>
            </div>

            {progress && (
                <Panel className="mt-6">
                    <h2 className="text-lg font-bold">Your pregnancy timeline</h2>
                    <ol className="space-y-2 text-sm">
                        {progress.milestones.map((m) => {
                            const past = today !== null && m.date < today;
                            return (
                                <li key={m.label} className={`flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-slate-100 pb-2 dark:border-slate-900 ${past ? "text-slate-400" : ""}`}>
                                    <span>{m.label}</span>
                                    <time dateTime={m.date} className="font-semibold">{formatIso(m.date, "medium")}</time>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="text-xs text-slate-500">
                        An estimate for planning only. Only about 4% of babies arrive on their due date. Your doctor or midwife may adjust it after an early ultrasound.
                    </p>
                </Panel>
            )}
        </ToolFrame>
    );
}
