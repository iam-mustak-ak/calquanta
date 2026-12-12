"use client";

import { useState } from "react";
import { STATE_SALES_TAX, salesTax } from "@/lib/pricing";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd } from "@/components/tools/ToolUi";

const CUSTOM = "custom";

export function SalesTaxCalculator() {
    const [mode, setMode] = useState<"add" | "remove">("add");
    const [amount, setAmount] = useState("100");
    const [stateName, setStateName] = useState("Texas");
    const [includeLocal, setIncludeLocal] = useState(true);
    const [customRate, setCustomRate] = useState("8.25");

    const st = STATE_SALES_TAX.find((s) => s.name === stateName);
    const rate =
        stateName === CUSTOM ? num(customRate) : st ? Math.round((st.state + (includeLocal ? st.avgLocal : 0)) * 1000) / 1000 : null;
    const a = num(amount);
    const valid = a !== null && a >= 0 && rate !== null && rate >= 0 && rate < 30;
    const r = valid ? salesTax(a!, rate!, mode) : null;

    return (
        <ToolFrame
            title="Sales Tax Calculator"
            intro="Add sales tax to a price, or work backward from a total to find the price before tax. Pick a state to use its 2026 state rate plus the average local rate, or enter your exact local rate."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented
                        name="st-mode"
                        legend="I want to"
                        value={mode}
                        options={[{ value: "add", label: "Add tax to a price" }, { value: "remove", label: "Remove tax from a total (reverse)" }]}
                        onChange={setMode}
                    />
                    <Field label={mode === "add" ? "Price before tax ($)" : "Total including tax ($)"}>
                        <NumberInput value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label="State">
                        <select className={INPUT_CLASS} value={stateName} onChange={(e) => setStateName(e.target.value)}>
                            {STATE_SALES_TAX.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                            <option value={CUSTOM}>Enter my own rate</option>
                        </select>
                    </Field>
                    {stateName === CUSTOM ? (
                        <Field label="Sales tax rate (%)" hint="Your combined state + county + city rate, from your receipt or state tax agency.">
                            <NumberInput value={customRate} onChange={setCustomRate} min={0} max={30} />
                        </Field>
                    ) : (
                        st && (
                            <label className="flex items-start gap-3 text-cq-small text-cq-text">
                                <input type="checkbox" className="size-5 shrink-0 accent-cq-blue" checked={includeLocal} onChange={(e) => setIncludeLocal(e.target.checked)} />
                                <span>
                                    Include average local tax ({st.avgLocal}%)
                                    <span className="block text-cq-caption text-cq-text-muted">State rate {st.state}%. Local rates vary by city and county; choose &ldquo;Enter my own rate&rdquo; for an exact figure.</span>
                                </span>
                            </label>
                        )
                    )}
                    {!valid && <p className="text-sm text-red-600">Enter an amount and a rate between 0% and 30%.</p>}
                </Panel>

                <ResultPanel>
                    {r ? (
                        <>
                            <BigResult
                                label={mode === "add" ? "Total with tax" : "Price before tax"}
                                value={usd.format(mode === "add" ? r.afterTax : r.beforeTax)}
                                note={`Sales tax rate ${rate}%`}
                            />
                            <StatList
                                items={[
                                    { label: "Price before tax", value: usd.format(r.beforeTax) },
                                    { label: "Sales tax", value: usd.format(r.tax) },
                                    { label: "Total with tax", value: usd.format(r.afterTax) },
                                ]}
                            />
                            <p className="text-xs text-cq-text-muted">Some items, such as groceries, clothing or prescription drugs, are taxed at lower rates or exempt in many states. Rates: Tax Foundation, July 1, 2026.</p>
                        </>
                    ) : (
                        <BigResult label="Total with tax" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
