"use client";

import { useState } from "react";
import { BigResult, Field, NumberInput, Panel, ResultPanel, StatList, ToolFrame, fmt, num } from "@/components/tools/ToolUi";

/** Score needed on the final: (target − current × (1 − w)) / w. */
export function requiredFinal(current: number, target: number, weightPct: number) {
    const w = weightPct / 100;
    return (target - current * (1 - w)) / w;
}

const LETTERS = [
    { letter: "A", min: 90 },
    { letter: "B", min: 80 },
    { letter: "C", min: 70 },
    { letter: "D", min: 60 },
];

export function FinalGradeCalculator() {
    const [current, setCurrent] = useState("85");
    const [target, setTarget] = useState("90");
    const [weight, setWeight] = useState("25");

    const c = num(current);
    const t = num(target);
    const w = num(weight);
    const valid = c !== null && t !== null && w !== null && c >= 0 && t >= 0 && w > 0 && w <= 100;
    const needed = valid ? requiredFinal(c, t, w) : null;

    let verdict = "";
    if (needed !== null) {
        if (needed > 100) verdict = "You would need more than 100% on the final, so this target is out of reach unless extra credit is available.";
        else if (needed <= 0) verdict = "You have already secured this grade, even with a zero on the final.";
        else verdict = `Score at least ${fmt(needed, 1)}% on the final to finish with ${fmt(t!, 1)}%.`;
    }

    return (
        <ToolFrame
            title="Final Grade Calculator"
            intro="Find out what you need on your final exam to get the class grade you want. Enter your current grade, your target grade and how much the final is worth."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Current grade (%)"><NumberInput value={current} onChange={setCurrent} min={0} /></Field>
                    <Field label="Grade you want (%)"><NumberInput value={target} onChange={setTarget} min={0} /></Field>
                    <Field label="Final exam weight (%)" hint="The share of your course grade the final counts for."><NumberInput value={weight} onChange={setWeight} min={1} max={100} /></Field>
                    {!valid && <p className="text-sm text-red-600">Enter grades of 0 or more and a final weight between 0 and 100.</p>}
                </Panel>

                <ResultPanel>
                    <BigResult label="You need on the final" value={needed === null ? "—" : `${fmt(needed, 1)}%`} note={verdict} />
                    {valid && (
                        <div>
                            <h3 className="mb-2 text-sm font-semibold">Score needed for each letter grade</h3>
                            <StatList
                                items={LETTERS.map(({ letter, min }) => {
                                    const n = requiredFinal(c!, min, w!);
                                    return {
                                        label: `${letter} (${min}%)`,
                                        value: n > 100 ? "Not possible" : n <= 0 ? "Secured" : `${fmt(n, 1)}%`,
                                    };
                                })}
                            />
                        </div>
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
