"use client";

import { useState } from "react";
import { describe, parseNumbers } from "@/lib/math-tools";
import { BigResult, Field, INPUT_CLASS, Panel, ResultPanel, Segmented, StatList, ToolFrame, fmt } from "@/components/tools/ToolUi";

export function StandardDeviationCalculator() {
    const [data, setData] = useState("10, 12, 23, 23, 16, 23, 21, 16");
    const [kind, setKind] = useState<"sample" | "population">("sample");

    const values = parseNumbers(data);
    const s = values && values.length > 0 ? describe(values) : null;
    const sd = s ? (kind === "sample" ? s.sampleSd : s.populationSd) : null;
    const variance = s ? (kind === "sample" ? s.sampleVariance : s.populationVariance) : null;
    const f = (n: number | null) => (n === null ? "—" : fmt(n, 6));

    return (
        <ToolFrame
            title="Standard Deviation Calculator"
            intro="Paste a list of numbers to get the sample or population standard deviation, variance, mean, median, mode and range, with the working shown."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Data set" hint="Separate numbers with commas, spaces or new lines. You can paste a column from a spreadsheet.">
                        <textarea className={`${INPUT_CLASS} min-h-36 font-cq-mono`} value={data} onChange={(e) => setData(e.target.value)} spellCheck={false} />
                    </Field>
                    <Segmented
                        name="sd-kind"
                        legend="Your data is a"
                        value={kind}
                        options={[{ value: "sample", label: "Sample (n − 1)" }, { value: "population", label: "Whole population (N)" }]}
                        onChange={setKind}
                    />
                    {!values && <p className="text-sm text-red-600">Only numbers are allowed. Check for letters or symbols.</p>}
                    {s && kind === "sample" && s.count < 2 && <p className="text-sm text-red-600">A sample needs at least 2 values.</p>}
                </Panel>

                <ResultPanel>
                    {s ? (
                        <>
                            <BigResult
                                label={kind === "sample" ? "Sample standard deviation (s)" : "Population standard deviation (σ)"}
                                value={f(sd)}
                                note={`${kind === "sample" ? "Variance s²" : "Variance σ²"} = ${f(variance)}`}
                            />
                            <StatList
                                items={[
                                    { label: "Count (n)", value: s.count },
                                    { label: "Sum", value: fmt(s.sum, 6) },
                                    { label: "Mean", value: fmt(s.mean, 6) },
                                    { label: "Median", value: fmt(s.median, 6) },
                                    { label: "Mode", value: s.modes.length ? s.modes.map((m) => fmt(m, 6)).join(", ") : "None (no repeats)" },
                                    { label: "Range", value: `${fmt(s.range, 6)} (${fmt(s.min, 6)} to ${fmt(s.max, 6)})` },
                                    { label: kind === "sample" ? "Population SD (σ)" : "Sample SD (s)", value: f(kind === "sample" ? s.populationSd : s.sampleSd) },
                                    { label: "Standard error of the mean", value: f(s.standardError) },
                                ]}
                            />
                            <div>
                                <h3 className="mb-2 text-cq-label text-cq-text">Working</h3>
                                <ol className="list-decimal space-y-1 pl-5 text-cq-small text-cq-text">
                                    <li>Mean = {fmt(s.sum, 6)} ÷ {s.count} = {fmt(s.mean, 6)}</li>
                                    <li>Sum of squared deviations Σ(x − mean)² = {fmt(s.sumSquares, 6)}</li>
                                    <li>
                                        Variance = {fmt(s.sumSquares, 6)} ÷ {kind === "sample" ? `(${s.count} − 1)` : s.count} = {f(variance)}
                                    </li>
                                    <li>Standard deviation = √{f(variance)} = {f(sd)}</li>
                                </ol>
                            </div>
                        </>
                    ) : (
                        <BigResult label="Standard deviation" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
