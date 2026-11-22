"use client";

import { useState } from "react";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, StatList, ToolFrame, num, useToday } from "@/components/tools/ToolUi";
import { addDaysIso, formatIso } from "@/lib/date-utils";
import { ovulationCycles } from "@/lib/pregnancy";

export function OvulationCalculator() {
    const today = useToday();
    const [date, setDate] = useState("");
    const [cycle, setCycle] = useState("28");
    const [luteal, setLuteal] = useState("14");

    const cycleLength = num(cycle);
    const lutealLength = num(luteal);
    const valid =
        cycleLength !== null && Number.isInteger(cycleLength) && cycleLength >= 21 && cycleLength <= 45 &&
        lutealLength !== null && Number.isInteger(lutealLength) && lutealLength >= 9 && lutealLength <= 16 &&
        lutealLength < cycleLength;
    const lastPeriod = date || (today ? addDaysIso(today, -7) : null);
    const cycles = lastPeriod && valid ? ovulationCycles(lastPeriod, cycleLength!, 6, lutealLength!) : [];
    // Show the first cycle whose window has not fully passed.
    const upcoming = cycles.find((c) => !today || c.fertileEnd >= today) ?? cycles[0];

    return (
        <ToolFrame
            title="Ovulation Calculator"
            intro="Find your most fertile days. Enter the first day of your last period and your cycle length to estimate your ovulation date, fertile window and next period for the next six cycles."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="First day of your last period">
                        <input type="date" value={lastPeriod ?? ""} onChange={(e) => setDate(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Cycle length (days)" hint="21–45 days. 28 is average.">
                            <NumberInput value={cycle} onChange={setCycle} min={21} max={45} step={1} />
                        </Field>
                        <Field label="Luteal phase (days)" hint="9–16 days. Leave 14 if unsure.">
                            <NumberInput value={luteal} onChange={setLuteal} min={9} max={16} step={1} />
                        </Field>
                    </div>
                    {!valid && <p className="text-sm text-red-600">Use a cycle of 21–45 days and a luteal phase of 9–16 days.</p>}
                </Panel>

                <ResultPanel>
                    <BigResult label="Next estimated ovulation" value={upcoming ? formatIso(upcoming.ovulation) : "—"} />
                    {upcoming && (
                        <StatList
                            items={[
                                { label: "Fertile window", value: `${formatIso(upcoming.fertileStart, "short")} – ${formatIso(upcoming.fertileEnd, "short")}` },
                                { label: "Most fertile days", value: `${formatIso(addDaysIso(upcoming.ovulation, -2), "short")} – ${formatIso(upcoming.ovulation, "short")}` },
                                { label: "Next period expected", value: formatIso(upcoming.nextPeriod, "medium") },
                                { label: "Pregnancy test from", value: formatIso(upcoming.nextPeriod, "medium") },
                                { label: "Due date if you conceive this cycle", value: formatIso(addDaysIso(upcoming.ovulation, 266), "medium") },
                            ]}
                        />
                    )}
                </ResultPanel>
            </div>

            {cycles.length > 0 && (
                <Panel className="mt-6">
                    <h2 className="text-lg font-bold">Your next six cycles</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-800">
                                    <th scope="col" className="py-2 pr-4">Period starts</th>
                                    <th scope="col" className="py-2 pr-4">Fertile window</th>
                                    <th scope="col" className="py-2 pr-4">Ovulation</th>
                                    <th scope="col" className="py-2">Next period</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cycles.map((c) => (
                                    <tr key={c.periodStart} className={`border-b border-slate-100 dark:border-slate-900 ${c === upcoming ? "font-semibold" : ""}`}>
                                        <td className="py-2 pr-4">{formatIso(c.periodStart, "medium")}</td>
                                        <td className="py-2 pr-4">{formatIso(c.fertileStart, "short")} – {formatIso(c.fertileEnd, "short")}</td>
                                        <td className="py-2 pr-4">{formatIso(c.ovulation, "medium")}</td>
                                        <td className="py-2">{formatIso(c.nextPeriod, "medium")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-slate-500">
                        Estimates assume regular cycles. Ovulation can shift from month to month, so this is not a method of birth control.
                    </p>
                </Panel>
            )}
        </ToolFrame>
    );
}
