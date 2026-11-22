"use client";

import { useState } from "react";
import { BUTTON_CLASS, BigResult, CHECKBOX_CLASS, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, StatList, ToolFrame, fmt, num, usd } from "@/components/tools/ToolUi";
import { formatHm, shiftMinutes, timecardTotals, type Shift } from "@/lib/timecard";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

interface Row {
    on: boolean;
    start: string;
    end: string;
    breakMinutes: string;
}

const DEFAULT_ROWS: Row[] = DAYS.map((_, i) => ({ on: i < 5, start: "09:00", end: "17:30", breakMinutes: "30" }));

export function HoursCalculator() {
    const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS);
    const [rate, setRate] = useState("20");
    const [otAfter, setOtAfter] = useState("40");
    const [otMultiplier, setOtMultiplier] = useState("1.5");

    const update = (index: number, patch: Partial<Row>) => setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
    const shifts: Shift[] = rows.filter((r) => r.on).map((r) => ({ start: r.start, end: r.end, breakMinutes: num(r.breakMinutes) ?? 0 }));
    const totals = timecardTotals(shifts, num(rate) ?? 0, num(otAfter) ?? 40, num(otMultiplier) ?? 1.5);
    const hasRate = (num(rate) ?? 0) > 0;

    return (
        <ToolFrame
            title="Hours Calculator"
            intro="Add up the hours you worked this week. Enter start and end times and unpaid breaks for each day to get total hours in decimal and hours:minutes, overtime, and gross pay."
        >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
                <Panel>
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-bold">Weekly time card</h2>
                        <button type="button" className={BUTTON_CLASS} onClick={() => setRows(DAYS.map(() => ({ on: false, start: "09:00", end: "17:00", breakMinutes: "0" })))}>
                            Clear all
                        </button>
                    </div>
                    <div className="space-y-3">
                        {rows.map((row, i) => {
                            const minutes = row.on ? shiftMinutes({ start: row.start, end: row.end, breakMinutes: num(row.breakMinutes) ?? 0 }) : null;
                            return (
                                <fieldset key={DAYS[i]} className="grid grid-cols-2 items-end gap-2 border-b border-slate-100 pb-3 dark:border-slate-900 sm:grid-cols-[8rem_1fr_1fr_5.5rem_4rem]">
                                    <legend className="sr-only">{DAYS[i]}</legend>
                                    <label className="col-span-2 flex items-center gap-2 text-sm font-semibold sm:col-span-1 sm:pb-3">
                                        <input type="checkbox" checked={row.on} onChange={(e) => update(i, { on: e.target.checked })} className={CHECKBOX_CLASS} />
                                        {DAYS[i]}
                                    </label>
                                    <label className="text-xs font-semibold">
                                        Start
                                        <input type="time" value={row.start} disabled={!row.on} onChange={(e) => update(i, { start: e.target.value })} className={`${INPUT_CLASS} mt-1 px-2 py-2`} />
                                    </label>
                                    <label className="text-xs font-semibold">
                                        End
                                        <input type="time" value={row.end} disabled={!row.on} onChange={(e) => update(i, { end: e.target.value })} className={`${INPUT_CLASS} mt-1 px-2 py-2`} />
                                    </label>
                                    <label className="text-xs font-semibold">
                                        Break (min)
                                        <input type="number" min={0} value={row.breakMinutes} disabled={!row.on} onChange={(e) => update(i, { breakMinutes: e.target.value })} className={`${INPUT_CLASS} mt-1 px-2 py-2`} />
                                    </label>
                                    <p className="pb-3 text-right text-sm font-bold tabular-nums">{minutes !== null ? formatHm(minutes) : "—"}</p>
                                </fieldset>
                            );
                        })}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Hourly rate ($)">
                            <NumberInput value={rate} onChange={setRate} min={0} />
                        </Field>
                        <Field label="Overtime after (hours/week)">
                            <NumberInput value={otAfter} onChange={setOtAfter} min={0} />
                        </Field>
                        <Field label="Overtime multiplier">
                            <NumberInput value={otMultiplier} onChange={setOtMultiplier} min={1} />
                        </Field>
                    </div>
                </Panel>

                <ResultPanel>
                    <BigResult label="Total hours" value={`${fmt(totals.totalMinutes / 60)} hrs`} note={`${formatHm(totals.totalMinutes)} (hours:minutes)`} />
                    <StatList
                        items={[
                            { label: "Regular hours", value: fmt(totals.regularMinutes / 60) },
                            { label: "Overtime hours", value: fmt(totals.overtimeMinutes / 60) },
                            ...(hasRate
                                ? [
                                      { label: "Regular pay", value: usd.format(totals.regularPay) },
                                      { label: "Overtime pay", value: usd.format(totals.overtimePay) },
                                      { label: "Gross pay", value: usd.format(totals.totalPay) },
                                  ]
                                : []),
                        ]}
                    />
                    <p className="text-xs text-slate-600 dark:text-slate-400">An end time before the start time counts as an overnight shift. Pay is before taxes.</p>
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
