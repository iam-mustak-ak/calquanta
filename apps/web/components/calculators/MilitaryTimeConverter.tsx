"use client";

import { useState } from "react";
import { format12, format24, parse12, parse24, spoken24 } from "@/lib/grades";
import { BigResult, Field, INPUT_CLASS, Panel, ResultPanel, Segmented, StatList, ToolFrame } from "@/components/tools/ToolUi";

export function MilitaryTimeConverter() {
    const [direction, setDirection] = useState<"to12" | "to24">("to12");
    const [value, setValue] = useState("1730");

    const t = direction === "to12" ? parse24(value) : parse12(value);

    return (
        <ToolFrame
            title="Military Time Converter"
            intro="Convert military (24-hour) time to standard 12-hour AM/PM time and back, and see how each time is said aloud."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented
                        name="mt-direction"
                        legend="Convert"
                        value={direction}
                        options={[{ value: "to12", label: "Military → standard" }, { value: "to24", label: "Standard → military" }]}
                        onChange={(d) => {
                            setDirection(d);
                            setValue(d === "to12" ? "1730" : "5:30 PM");
                        }}
                    />
                    <Field label={direction === "to12" ? "Military time" : "Standard time"} hint={direction === "to12" ? "Like 1730, 17:30 or 0745." : "Like 5:30 PM, 7 am or 12:15 a.m."}>
                        <input className={`${INPUT_CLASS} font-cq-mono`} value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
                    </Field>
                    {!t && <p className="text-sm text-red-600">{direction === "to12" ? "Enter a 24-hour time from 0000 to 2359." : "Enter a time from 12:00 AM to 11:59 PM."}</p>}
                </Panel>

                <ResultPanel>
                    {t ? (
                        <>
                            <BigResult label={direction === "to12" ? "Standard time" : "Military time"} value={direction === "to12" ? format12(t) : format24(t)} note={`Said as “${spoken24(t)}”`} />
                            <StatList
                                items={[
                                    { label: "Military time", value: format24(t) },
                                    { label: "24-hour clock", value: `${format24(t).slice(0, 2)}:${format24(t).slice(2)}` },
                                    { label: "12-hour clock", value: format12(t) },
                                ]}
                            />
                            <p className="text-xs text-cq-text-muted">For PM times, add 12 to the hour (5:30 PM → 1730). For hours 13–23, subtract 12 (2145 → 9:45 PM). Midnight is 0000, noon is 1200.</p>
                        </>
                    ) : (
                        <BigResult label="Converted time" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
