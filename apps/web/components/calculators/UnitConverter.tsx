"use client";

import { useState } from "react";
import { BUTTON_CLASS, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, ToolFrame, num } from "@/components/tools/ToolUi";
import { UNIT_CATEGORIES, convert, formatNumber } from "@/lib/units";

export function UnitConverter() {
    const [categoryId, setCategoryId] = useState("length");
    const category = UNIT_CATEGORIES.find((c) => c.id === categoryId)!;
    const [fromId, setFromId] = useState(category.defaults[0]);
    const [toId, setToId] = useState(category.defaults[1]);
    const [value, setValue] = useState("1");

    const changeCategory = (id: string) => {
        const next = UNIT_CATEGORIES.find((c) => c.id === id)!;
        setCategoryId(id);
        setFromId(next.defaults[0]);
        setToId(next.defaults[1]);
    };

    const from = category.units.find((u) => u.id === fromId) ?? category.units[0]!;
    const to = category.units.find((u) => u.id === toId) ?? category.units[1]!;
    const v = num(value);
    const result = v === null ? null : convert(v, from, to);

    return (
        <ToolFrame
            title="Unit Converter"
            intro="Convert length, weight, volume, area, speed and data storage units instantly. Metric and US customary units use exact official conversion factors."
        >
            <Segmented name="unit-category" legend="What are you converting?" value={categoryId} onChange={changeCategory} options={UNIT_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))} />

            <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Value"><NumberInput value={value} onChange={setValue} /></Field>
                    <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                        <Field label="From">
                            <select value={from.id} onChange={(e) => setFromId(e.target.value)} className={INPUT_CLASS}>
                                {category.units.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
                            </select>
                        </Field>
                        <button type="button" aria-label="Swap units" className={`${BUTTON_CLASS} mb-1.5`} onClick={() => { setFromId(to.id); setToId(from.id); }}>⇄</button>
                        <Field label="To">
                            <select value={to.id} onChange={(e) => setToId(e.target.value)} className={INPUT_CLASS}>
                                {category.units.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
                            </select>
                        </Field>
                    </div>
                </Panel>

                <ResultPanel>
                    <h2 className="text-lg font-bold">Result</h2>
                    <p className="break-words text-3xl font-extrabold text-slate-900 dark:text-white">
                        {result === null ? "—" : formatNumber(result)}
                    </p>
                    <p className="text-sm font-semibold">{to.label}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Factor: 1 × {from.label} = {formatNumber(convert(1, from, to))} × {to.label}
                    </p>
                    {v !== null && (
                        <dl className="space-y-1 border-t border-brand/20 pt-4 text-sm">
                            {category.units.filter((u) => u.id !== from.id).map((u) => (
                                <div key={u.id} className="flex justify-between gap-4">
                                    <dt className="text-slate-600 dark:text-slate-400">{u.label}</dt>
                                    <dd className="text-right font-semibold tabular-nums">{formatNumber(convert(v, from, u))}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
