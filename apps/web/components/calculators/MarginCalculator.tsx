"use client";

import { useState } from "react";
import { margin } from "@/lib/pricing";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd } from "@/components/tools/ToolUi";

type Known = "price" | "marginPct" | "markupPct";

const pct = (n: number) => (Number.isFinite(n) ? `${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}%` : "—");

export function MarginCalculator() {
    const [known, setKnown] = useState<Known>("price");
    const [cost, setCost] = useState("60");
    const [value, setValue] = useState("100");

    const c = num(cost);
    const v = num(value);
    const r =
        c !== null && c >= 0 && v !== null
            ? margin(c, known === "price" ? { price: v } : known === "marginPct" ? { marginPct: v } : { markupPct: v })
            : null;

    return (
        <ToolFrame
            title="Profit Margin Calculator"
            intro="Find your gross profit margin and markup from cost and selling price, or set a price that hits a target margin or markup."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented
                        name="margin-known"
                        legend="I know the"
                        value={known}
                        options={[
                            { value: "price", label: "Selling price" },
                            { value: "marginPct", label: "Target margin %" },
                            { value: "markupPct", label: "Target markup %" },
                        ]}
                        onChange={(k) => {
                            setKnown(k);
                            setValue(k === "price" ? "100" : k === "marginPct" ? "40" : "50");
                        }}
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Cost ($)" hint="What you pay for the item, incl. shipping.">
                            <NumberInput value={cost} onChange={setCost} min={0} />
                        </Field>
                        <Field label={known === "price" ? "Selling price ($)" : known === "marginPct" ? "Margin (%)" : "Markup (%)"}>
                            <NumberInput value={value} onChange={setValue} min={0} max={known === "marginPct" ? 99.99 : undefined} />
                        </Field>
                    </div>
                    {known === "marginPct" && v !== null && v >= 100 && <p className="text-sm text-red-600">Margin must be below 100%.</p>}
                </Panel>

                <ResultPanel>
                    {r ? (
                        <>
                            <BigResult
                                label={known === "price" ? "Gross margin" : "Selling price"}
                                value={known === "price" ? pct(r.marginPct) : usd.format(r.price)}
                                note={known === "price" ? `Markup ${pct(r.markupPct)}` : `Margin ${pct(r.marginPct)} · markup ${pct(r.markupPct)}`}
                            />
                            <StatList
                                items={[
                                    { label: "Cost", value: usd.format(r.cost) },
                                    { label: "Selling price", value: usd.format(r.price) },
                                    { label: "Gross profit", value: usd.format(r.profit) },
                                    { label: "Margin (profit ÷ price)", value: pct(r.marginPct) },
                                    { label: "Markup (profit ÷ cost)", value: pct(r.markupPct) },
                                ]}
                            />
                            {r.profit < 0 && <p className="text-cq-small text-cq-text-muted">The selling price is below cost, so this sale loses money.</p>}
                        </>
                    ) : (
                        <BigResult label="Gross margin" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
