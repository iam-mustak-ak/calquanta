"use client";

import { useEffect, useState } from "react";
import { CopyButton, Field, INPUT_CLASS, Panel, ResultPanel, Segmented, StatList, ToolFrame } from "@/components/tools/ToolUi";

const RTF = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function relative(ms: number, now: number) {
    const diff = (ms - now) / 1000;
    const abs = Math.abs(diff);
    const [value, unit]: [number, Intl.RelativeTimeFormatUnit] =
        abs < 60 ? [diff, "second"] : abs < 3600 ? [diff / 60, "minute"] : abs < 86400 ? [diff / 3600, "hour"] : abs < 2_592_000 ? [diff / 86400, "day"] : abs < 31_536_000 ? [diff / 2_592_000, "month"] : [diff / 31_536_000, "year"];
    return RTF.format(Math.round(value), unit);
}

/** Treats values above ~5138 AD in seconds (1e11) as milliseconds, and above 1e14 as microseconds. */
export function timestampToMs(text: string): { ms: number; unit: string } | null {
    if (!/^-?\d+(\.\d+)?$/.test(text.trim())) return null;
    const n = Number(text);
    const abs = Math.abs(n);
    const [ms, unit] = abs >= 1e17 ? [n / 1e6, "nanoseconds"] : abs >= 1e14 ? [n / 1000, "microseconds"] : abs >= 1e11 ? [n, "milliseconds"] : [n * 1000, "seconds"];
    return Math.abs(ms) <= 8.64e15 ? { ms, unit } : null;
}

export function UnixTimestampConverter() {
    const [now, setNow] = useState<number | null>(null);
    const [input, setInput] = useState("");
    const [dateInput, setDateInput] = useState("");
    const [zone, setZone] = useState<"local" | "utc">("local");

    useEffect(() => {
        const tick = () => setNow(Date.now());
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const parsed = timestampToMs(input || (now !== null ? String(Math.floor(now / 1000)) : ""));
    const date = parsed ? new Date(parsed.ms) : null;

    const dateMs = (() => {
        if (!dateInput) return null;
        const ms = zone === "utc" ? Date.parse(`${dateInput}Z`) : new Date(dateInput).getTime();
        return Number.isNaN(ms) ? null : ms;
    })();

    return (
        <ToolFrame
            title="Unix Timestamp Converter"
            intro="Convert Unix epoch timestamps to human-readable dates and back. Seconds, milliseconds and microseconds are detected automatically, with results in UTC and your local time."
        >
            <ResultPanel className="mb-6">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Current Unix timestamp</p>
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-3xl font-extrabold tabular-nums">{now === null ? "—" : Math.floor(now / 1000)}</p>
                    <CopyButton text={now === null ? "" : String(Math.floor(now / 1000))} />
                </div>
                <p className="text-sm tabular-nums text-slate-600 dark:text-slate-400">Milliseconds: {now ?? "—"}</p>
            </ResultPanel>

            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <h2 className="text-lg font-bold">Timestamp to date</h2>
                    <Field label="Unix timestamp">
                        <input value={input} onChange={(e) => setInput(e.target.value)} inputMode="numeric" placeholder={now ? String(Math.floor(now / 1000)) : "1767225600"} className={`${INPUT_CLASS} font-mono`} />
                    </Field>
                    {date ? (
                        <StatList
                            items={[
                                { label: "Detected unit", value: parsed!.unit },
                                { label: "UTC", value: date.toUTCString() },
                                { label: "Your local time", value: date.toLocaleString("en-US", { dateStyle: "full", timeStyle: "long" }) },
                                { label: "ISO 8601", value: <code className="text-xs">{date.toISOString()}</code> },
                                { label: "Relative", value: now !== null ? relative(parsed!.ms, now) : "—" },
                            ]}
                        />
                    ) : (
                        input && <p className="text-sm text-red-600">Enter a whole or decimal number of seconds or milliseconds.</p>
                    )}
                </Panel>

                <Panel>
                    <h2 className="text-lg font-bold">Date to timestamp</h2>
                    <Field label="Date and time">
                        <input type="datetime-local" step={1} value={dateInput} onChange={(e) => setDateInput(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                    <Segmented name="tz" legend="Interpret as" value={zone} onChange={setZone} options={[{ value: "local", label: "My local time" }, { value: "utc", label: "UTC" }]} />
                    {dateMs !== null && (
                        <StatList
                            items={[
                                { label: "Seconds", value: <span className="flex items-center gap-2 font-mono">{Math.floor(dateMs / 1000)} <CopyButton text={String(Math.floor(dateMs / 1000))} /></span> },
                                { label: "Milliseconds", value: <span className="font-mono">{dateMs}</span> },
                                { label: "ISO 8601 (UTC)", value: <code className="text-xs">{new Date(dateMs).toISOString()}</code> },
                            ]}
                        />
                    )}
                </Panel>
            </div>
        </ToolFrame>
    );
}
