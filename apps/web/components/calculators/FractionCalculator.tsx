"use client";

import { useState } from "react";
import { formatFraction, fractionOp, parseFraction, toMixed, type FractionOp } from "@/lib/math-tools";
import { BigResult, Field, INPUT_CLASS, Panel, ResultPanel, Segmented, StatList, ToolFrame, fmt } from "@/components/tools/ToolUi";

const OPS: { value: FractionOp; label: string }[] = [
    { value: "+", label: "+ Add" },
    { value: "-", label: "− Subtract" },
    { value: "×", label: "× Multiply" },
    { value: "÷", label: "÷ Divide" },
];

export function FractionCalculator() {
    const [a, setA] = useState("1 1/2");
    const [b, setB] = useState("3/4");
    const [op, setOp] = useState<FractionOp>("+");

    const fa = parseFraction(a);
    const fb = parseFraction(b);
    const r = fa && fb ? fractionOp(fa, op, fb) : null;
    const divByZero = fa && fb && op === "÷" && fb.n === 0;

    return (
        <ToolFrame
            title="Fraction Calculator"
            intro="Add, subtract, multiply and divide fractions and mixed numbers. Get the answer in simplest form, as a mixed number and as a decimal, with every step shown."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="First fraction" hint='Like 3/4, a mixed number like 1 1/2, a whole number or a decimal.'>
                        <input className={INPUT_CLASS} value={a} onChange={(e) => setA(e.target.value)} inputMode="text" autoComplete="off" />
                    </Field>
                    <Segmented name="fraction-op" legend="Operation" value={op} options={OPS} onChange={setOp} />
                    <Field label="Second fraction">
                        <input className={INPUT_CLASS} value={b} onChange={(e) => setB(e.target.value)} inputMode="text" autoComplete="off" />
                    </Field>
                    {(!fa || !fb) && <p className="text-sm text-red-600">Enter each value as a fraction (3/4), mixed number (1 1/2), whole number or decimal. Denominators can&apos;t be zero.</p>}
                    {divByZero && <p className="text-sm text-red-600">You can&apos;t divide by zero.</p>}
                </Panel>

                <ResultPanel>
                    {r && fa && fb ? (
                        <>
                            <BigResult
                                label={`${toMixed(fa)} ${op} ${toMixed(fb)} =`}
                                value={formatFraction(r.result)}
                                note={r.result.d !== 1 && Math.abs(r.result.n) > r.result.d ? `Mixed number: ${toMixed(r.result)}` : undefined}
                            />
                            <StatList
                                items={[
                                    { label: "Simplest form", value: formatFraction(r.result) },
                                    { label: "Mixed number", value: toMixed(r.result) },
                                    { label: "Decimal", value: fmt(r.result.n / r.result.d, 6) },
                                    { label: "Percent", value: `${fmt((r.result.n / r.result.d) * 100, 4)}%` },
                                ]}
                            />
                            <div>
                                <h3 className="mb-2 text-cq-label text-cq-text">Steps</h3>
                                <ol className="list-decimal space-y-1 pl-5 text-cq-small text-cq-text">
                                    {fa.d !== 1 && a.trim().includes(" ") && <li>Convert {a.trim()} to an improper fraction: {formatFraction(fa)}</li>}
                                    {fb.d !== 1 && b.trim().includes(" ") && <li>Convert {b.trim()} to an improper fraction: {formatFraction(fb)}</li>}
                                    {r.steps.map((s) => <li key={s}>{s}</li>)}
                                </ol>
                            </div>
                        </>
                    ) : (
                        <BigResult label="Answer" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
