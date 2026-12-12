"use client";

import { useState } from "react";
import { discount } from "@/lib/pricing";
import { BUTTON_CLASS, BigResult, Field, NumberInput, Panel, ResultPanel, StatList, ToolFrame, num, usd } from "@/components/tools/ToolUi";

const QUICK = [10, 15, 20, 25, 30, 40, 50, 70];

export function DiscountCalculator() {
    const [price, setPrice] = useState("80");
    const [off, setOff] = useState("25");
    const [extra, setExtra] = useState("");
    const [amountOff, setAmountOff] = useState("");
    const [tax, setTax] = useState("");

    const p = num(price);
    const o = num(off) ?? 0;
    const e = num(extra) ?? 0;
    const valid = p !== null && p >= 0 && o >= 0 && o <= 100 && e >= 0 && e <= 100;
    const r = valid ? discount(p!, o, e, num(amountOff) ?? 0, num(tax) ?? undefined) : null;

    return (
        <ToolFrame
            title="Discount Calculator"
            intro="Find the sale price after a percent-off discount, how much you save, and the price after tax. Stack an extra percent off or a coupon to see the real total discount."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Original price ($)"><NumberInput value={price} onChange={setPrice} min={0} /></Field>
                        <Field label="Discount (% off)"><NumberInput value={off} onChange={setOff} min={0} max={100} /></Field>
                    </div>
                    <div className="flex flex-wrap gap-2" aria-label="Common discounts">
                        {QUICK.map((q) => (
                            <button key={q} type="button" className={`${BUTTON_CLASS} ${o === q ? "border-cq-blue bg-cq-blue text-cq-on-accent hover:text-cq-on-accent" : ""}`} aria-pressed={o === q} onClick={() => setOff(String(q))}>
                                {q}% off
                            </button>
                        ))}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Extra % off (optional)" hint="Applied to the already-reduced price.">
                            <NumberInput value={extra} onChange={setExtra} min={0} max={100} placeholder="0" />
                        </Field>
                        <Field label="Coupon $ off (optional)"><NumberInput value={amountOff} onChange={setAmountOff} min={0} placeholder="0" /></Field>
                        <Field label="Sales tax % (optional)"><NumberInput value={tax} onChange={setTax} min={0} max={30} placeholder="0" /></Field>
                    </div>
                    {!valid && <p className="text-sm text-red-600">Enter a price and discounts between 0% and 100%.</p>}
                </Panel>

                <ResultPanel>
                    {r ? (
                        <>
                            <BigResult label="Sale price" value={usd.format(r.finalPrice)} note={`You save ${usd.format(r.saved)} (${r.totalPercentOff}% off overall)`} />
                            <StatList
                                items={[
                                    { label: "Original price", value: usd.format(r.original) },
                                    { label: "You save", value: usd.format(r.saved) },
                                    { label: "Total discount", value: `${r.totalPercentOff}%` },
                                    ...(r.afterTax !== null ? [{ label: "Sale price with tax", value: usd.format(r.afterTax) }] : []),
                                ]}
                            />
                            {e > 0 && (
                                <p className="text-cq-small text-cq-text-muted">
                                    {o}% off plus an extra {e}% off is {r.totalPercentOff}% off in total, not {o + e}%, because the second discount applies to the reduced price.
                                </p>
                            )}
                        </>
                    ) : (
                        <BigResult label="Sale price" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
