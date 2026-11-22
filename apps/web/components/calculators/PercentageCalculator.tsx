"use client";

import { useState, type ReactNode } from "react";
import { ToolFrame, num } from "@/components/tools/ToolUi";

const INLINE_CLASS =
    "inline-block w-28 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center text-slate-900 focus:border-brand focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white";

function format(value: number | null, suffix = "") {
    if (value === null || !Number.isFinite(value)) return "—";
    return `${Number(value.toPrecision(12)).toLocaleString("en-US", { maximumFractionDigits: 6 })}${suffix}`;
}

function Inline({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
    return (
        <input
            type="number"
            inputMode="decimal"
            aria-label={label}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={INLINE_CLASS}
        />
    );
}

function Card({ title, children, result, formula }: { title: string; children: ReactNode; result: string; formula: string }) {
    return (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
            <h2 className="text-base font-bold">{title}</h2>
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">{children}</div>
            <p className="rounded-xl bg-brand/5 px-4 py-3 text-2xl font-extrabold text-slate-900 dark:text-white" role="status" aria-live="polite">
                {result}
            </p>
            <p className="text-xs text-slate-500">{formula}</p>
        </section>
    );
}

export function PercentageCalculator() {
    const [a1, setA1] = useState("20");
    const [b1, setB1] = useState("150");
    const [a2, setA2] = useState("30");
    const [b2, setB2] = useState("120");
    const [a3, setA3] = useState("80");
    const [b3, setB3] = useState("100");
    const [a4, setA4] = useState("45");
    const [b4, setB4] = useState("15");
    const [a5, setA5] = useState("200");
    const [b5, setB5] = useState("15");
    const [dir5, setDir5] = useState<"increase" | "decrease">("increase");
    const [a6, setA6] = useState("40");
    const [b6, setB6] = useState("60");

    const n = (s: string) => num(s);
    const r1 = n(a1) !== null && n(b1) !== null ? (n(a1)! / 100) * n(b1)! : null;
    const r2 = n(a2) !== null && n(b2) ? (n(a2)! / n(b2)!) * 100 : null;
    const r3 = n(a3) !== null && n(b3) ? ((n(b3)! - n(a3)!) / Math.abs(n(a3)!)) * 100 : null;
    const r4 = n(a4) !== null && n(b4) ? n(a4)! / (n(b4)! / 100) : null;
    const r5 = n(a5) !== null && n(b5) !== null ? n(a5)! * (1 + ((dir5 === "increase" ? 1 : -1) * n(b5)!) / 100) : null;
    const r6 =
        n(a6) !== null && n(b6) !== null && n(a6)! + n(b6)! !== 0
            ? (Math.abs(n(a6)! - n(b6)!) / ((n(a6)! + n(b6)!) / 2)) * 100
            : null;
    const changeWord = r3 === null ? "" : r3 >= 0 ? "increase" : "decrease";

    return (
        <ToolFrame
            title="Percentage Calculator"
            intro="Solve any percentage problem: find a percent of a number, what percent one number is of another, percentage increase or decrease, and the original value before a percentage."
        >
            <div className="grid gap-4 md:grid-cols-2">
                <Card title="What is X% of Y?" result={format(r1)} formula="X ÷ 100 × Y">
                    What is <Inline value={a1} onChange={setA1} label="Percent" /> % of <Inline value={b1} onChange={setB1} label="Number" /> ?
                </Card>
                <Card title="X is what percent of Y?" result={format(r2, "%")} formula="X ÷ Y × 100">
                    <Inline value={a2} onChange={setA2} label="Part" /> is what % of <Inline value={b2} onChange={setB2} label="Whole" /> ?
                </Card>
                <Card
                    title="Percentage change from X to Y"
                    result={r3 === null ? "—" : `${format(Math.abs(r3), "%")} ${changeWord}`}
                    formula="(Y − X) ÷ |X| × 100"
                >
                    From <Inline value={a3} onChange={setA3} label="Original value" /> to <Inline value={b3} onChange={setB3} label="New value" />
                </Card>
                <Card title="X is Y% of what?" result={format(r4)} formula="X ÷ (Y ÷ 100)">
                    <Inline value={a4} onChange={setA4} label="Part" /> is <Inline value={b4} onChange={setB4} label="Percent" /> % of what?
                </Card>
                <Card title="Increase or decrease a number by a percent" result={format(r5)} formula="X × (1 ± Y ÷ 100)">
                    <select aria-label="Increase or decrease" value={dir5} onChange={(e) => setDir5(e.target.value as "increase" | "decrease")} className={INLINE_CLASS.replace("w-28 ", "w-auto ")}>
                        <option value="increase">Increase</option>
                        <option value="decrease">Decrease</option>
                    </select>
                    <Inline value={a5} onChange={setA5} label="Number" /> by <Inline value={b5} onChange={setB5} label="Percent" /> %
                </Card>
                <Card title="Percentage difference between X and Y" result={format(r6, "%")} formula="|X − Y| ÷ ((X + Y) ÷ 2) × 100">
                    Between <Inline value={a6} onChange={setA6} label="First value" /> and <Inline value={b6} onChange={setB6} label="Second value" />
                </Card>
            </div>
        </ToolFrame>
    );
}
