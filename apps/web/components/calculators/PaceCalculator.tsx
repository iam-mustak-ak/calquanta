"use client";

import { useState } from "react";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num } from "@/components/tools/ToolUi";

const KM_PER_MI = 1.609344;
const RACES = [
    { label: "5K", km: 5 },
    { label: "10K", km: 10 },
    { label: "Half marathon", km: 21.0975 },
    { label: "Marathon", km: 42.195 },
];

/** Parses "h:mm:ss", "mm:ss" or plain minutes into seconds. */
export function parseDuration(text: string): number | null {
    const parts = text.trim().split(":");
    if (parts.length === 0 || parts.length > 3 || parts.some((p) => p === "" || !/^\d+(\.\d+)?$/.test(p))) return null;
    const nums = parts.map(Number);
    const seconds = nums.length === 1 ? nums[0]! * 60 : nums.length === 2 ? nums[0]! * 60 + nums[1]! : nums[0]! * 3600 + nums[1]! * 60 + nums[2]!;
    return seconds > 0 ? seconds : null;
}

export function formatDuration(totalSeconds: number) {
    const s = Math.round(totalSeconds);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}

type Solve = "pace" | "time" | "distance";
type Unit = "km" | "mi";

export function PaceCalculator() {
    const [solve, setSolve] = useState<Solve>("pace");
    const [unit, setUnit] = useState<Unit>("km");
    const [distance, setDistance] = useState("10");
    const [time, setTime] = useState("55:00");
    const [pace, setPace] = useState("5:30");

    const distKm = (() => {
        const d = num(distance);
        return d !== null && d > 0 ? (unit === "km" ? d : d * KM_PER_MI) : null;
    })();
    const timeS = parseDuration(time);
    const paceS = parseDuration(pace); // per selected unit
    const pacePerKm = paceS === null ? null : unit === "km" ? paceS : paceS / KM_PER_MI;

    let secPerKm: number | null = null;
    let km: number | null = null;
    let total: number | null = null;
    if (solve === "pace" && distKm && timeS) { km = distKm; total = timeS; secPerKm = timeS / distKm; }
    if (solve === "time" && distKm && pacePerKm) { km = distKm; secPerKm = pacePerKm; total = distKm * pacePerKm; }
    if (solve === "distance" && timeS && pacePerKm) { secPerKm = pacePerKm; total = timeS; km = timeS / pacePerKm; }

    const headline =
        secPerKm === null ? "—"
        : solve === "pace" ? `${formatDuration(unit === "km" ? secPerKm : secPerKm * KM_PER_MI)} /${unit}`
        : solve === "time" ? formatDuration(total!)
        : `${(unit === "km" ? km! : km! / KM_PER_MI).toFixed(2)} ${unit}`;

    const unitLen = unit === "km" ? 1 : KM_PER_MI;
    const splits = secPerKm && km ? Array.from({ length: Math.min(60, Math.ceil(km / unitLen - 1e-9)) }, (_, i) => {
        const d = Math.min((i + 1) * unitLen, km);
        return { label: i + 1 === Math.ceil(km / unitLen - 1e-9) && Math.abs(d / unitLen - (i + 1)) > 1e-6 ? (d / unitLen).toFixed(2) : String(i + 1), time: d * secPerKm };
    }) : [];

    return (
        <ToolFrame
            title="Pace Calculator"
            intro="Calculate your running pace, finish time or distance. Enter any two of distance, time and pace to get the third, plus speed, race-time predictions and splits."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented name="pace-solve" legend="Calculate" value={solve} onChange={setSolve} options={[{ value: "pace", label: "Pace" }, { value: "time", label: "Finish time" }, { value: "distance", label: "Distance" }]} />
                    <Segmented name="pace-unit" legend="Units" value={unit} onChange={setUnit} options={[{ value: "km", label: "Kilometers" }, { value: "mi", label: "Miles" }]} />
                    {solve !== "distance" && (
                        <div className="space-y-2">
                            <Field label={`Distance (${unit})`}><NumberInput value={distance} onChange={setDistance} min={0} /></Field>
                            <div className="flex flex-wrap gap-2">
                                {RACES.map((race) => (
                                    <button key={race.label} type="button" onClick={() => setDistance((unit === "km" ? race.km : race.km / KM_PER_MI).toFixed(unit === "km" ? 4 : 3).replace(/\.?0+$/, ""))} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold hover:border-brand dark:border-slate-700">
                                        {race.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {solve !== "time" && (
                        <Field label="Time (h:mm:ss or mm:ss)">
                            <input value={time} onChange={(e) => setTime(e.target.value)} inputMode="numeric" placeholder="55:00" className={INPUT_CLASS} />
                        </Field>
                    )}
                    {solve !== "pace" && (
                        <Field label={`Pace (mm:ss per ${unit})`}>
                            <input value={pace} onChange={(e) => setPace(e.target.value)} inputMode="numeric" placeholder="5:30" className={INPUT_CLASS} />
                        </Field>
                    )}
                </Panel>

                <ResultPanel>
                    <BigResult label={solve === "pace" ? "Your pace" : solve === "time" ? "Finish time" : "Distance"} value={headline} note={secPerKm === null ? "Enter valid values, for example 10 and 55:00." : undefined} />
                    {secPerKm !== null && (
                        <StatList
                            items={[
                                { label: "Pace per kilometer", value: `${formatDuration(secPerKm)} /km` },
                                { label: "Pace per mile", value: `${formatDuration(secPerKm * KM_PER_MI)} /mi` },
                                { label: "Speed", value: `${(3600 / secPerKm).toFixed(2)} km/h · ${(3600 / (secPerKm * KM_PER_MI)).toFixed(2)} mph` },
                                ...RACES.map((race) => ({ label: `${race.label} at this pace`, value: formatDuration(race.km * secPerKm!) })),
                            ]}
                        />
                    )}
                </ResultPanel>
            </div>

            {splits.length > 1 && (
                <Panel className="mt-6">
                    <h2 className="text-lg font-bold">Splits per {unit === "km" ? "kilometer" : "mile"}</h2>
                    <ol className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm tabular-nums sm:grid-cols-3 md:grid-cols-4">
                        {splits.map((split) => (
                            <li key={split.label} className="flex justify-between border-b border-slate-100 py-1 dark:border-slate-900">
                                <span className="text-slate-500">{split.label} {unit}</span>
                                <span className="font-semibold">{formatDuration(split.time)}</span>
                            </li>
                        ))}
                    </ol>
                </Panel>
            )}
        </ToolFrame>
    );
}
