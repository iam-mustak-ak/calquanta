"use client";

import { useState } from "react";
import { LETTER_SCALE, letterGrade, pointsAverage, weightedAverage } from "@/lib/grades";
import { BUTTON_CLASS, BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, fmt, num } from "@/components/tools/ToolUi";

interface Row {
    id: number;
    name: string;
    a: string; // grade % (weighted) or points earned
    b: string; // weight % (weighted) or points possible
}

const WEIGHTED_START: Row[] = [
    { id: 1, name: "Homework", a: "92", b: "20" },
    { id: 2, name: "Quizzes", a: "85", b: "15" },
    { id: 3, name: "Midterm", a: "78", b: "25" },
    { id: 4, name: "Project", a: "88", b: "15" },
];
const POINTS_START: Row[] = [
    { id: 1, name: "Assignment 1", a: "45", b: "50" },
    { id: 2, name: "Quiz 1", a: "18", b: "20" },
    { id: 3, name: "Test 1", a: "82", b: "100" },
];

export function GradeCalculator() {
    const [mode, setMode] = useState<"weighted" | "points">("weighted");
    const [rows, setRows] = useState<Row[]>(WEIGHTED_START);
    const [nextId, setNextId] = useState(10);

    const switchMode = (m: "weighted" | "points") => {
        setMode(m);
        setRows(m === "weighted" ? WEIGHTED_START : POINTS_START);
    };
    const update = (id: number, key: "name" | "a" | "b", value: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

    const parsed = rows.map((r) => ({ a: num(r.a), b: num(r.b) })).filter((r) => r.a !== null && r.b !== null) as { a: number; b: number }[];
    const w = mode === "weighted" ? weightedAverage(parsed.map((r) => ({ grade: r.a, weight: r.b }))) : null;
    const p = mode === "points" ? pointsAverage(parsed.map((r) => ({ earned: r.a, possible: r.b }))) : null;
    const average = w?.average ?? p?.average ?? null;
    const letter = average !== null ? letterGrade(average) : null;

    return (
        <ToolFrame
            title="Grade Calculator"
            intro="Calculate your current class grade from weighted categories or total points. See your percentage, letter grade and GPA points."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented
                        name="grade-mode"
                        legend="My class is graded by"
                        value={mode}
                        options={[{ value: "weighted", label: "Weighted categories (%)" }, { value: "points", label: "Total points" }]}
                        onChange={switchMode}
                    />
                    <fieldset className="space-y-3">
                        <legend className="sr-only">Assignments</legend>
                        {rows.map((r, idx) => (
                            <div key={r.id} className="grid grid-cols-[1fr_5.5rem_5.5rem_auto] items-end gap-2">
                                <Field label={idx === 0 ? (mode === "weighted" ? "Category" : "Assignment") : ""}>
                                    <input className={INPUT_CLASS} value={r.name} onChange={(e) => update(r.id, "name", e.target.value)} aria-label={`Name ${idx + 1}`} />
                                </Field>
                                <Field label={idx === 0 ? (mode === "weighted" ? "Grade %" : "Earned") : ""}>
                                    <NumberInput value={r.a} onChange={(v) => update(r.id, "a", v)} min={0} aria-label={`${mode === "weighted" ? "Grade" : "Points earned"} ${idx + 1}`} />
                                </Field>
                                <Field label={idx === 0 ? (mode === "weighted" ? "Weight %" : "Possible") : ""}>
                                    <NumberInput value={r.b} onChange={(v) => update(r.id, "b", v)} min={0} aria-label={`${mode === "weighted" ? "Weight" : "Points possible"} ${idx + 1}`} />
                                </Field>
                                <button type="button" className={BUTTON_CLASS} disabled={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))} aria-label={`Remove row ${idx + 1}`}>
                                    ✕
                                </button>
                            </div>
                        ))}
                    </fieldset>
                    <button
                        type="button"
                        className={BUTTON_CLASS}
                        disabled={rows.length >= 25}
                        onClick={() => {
                            setRows((rs) => [...rs, { id: nextId, name: mode === "weighted" ? `Category ${rs.length + 1}` : `Assignment ${rs.length + 1}`, a: "", b: "" }]);
                            setNextId((n) => n + 1);
                        }}
                    >
                        + Add row
                    </button>
                </Panel>

                <ResultPanel>
                    {average !== null && letter ? (
                        <>
                            <BigResult label="Current grade" value={`${fmt(average, 2)}%`} note={`Letter grade ${letter.letter} · ${letter.gpa.toFixed(1)} GPA points`} />
                            <StatList
                                items={
                                    w
                                        ? [
                                              { label: "Weight graded so far", value: `${fmt(w.totalWeight, 2)}%` },
                                              ...(w.totalWeight < 100 ? [{ label: "Weight still to come", value: `${fmt(100 - w.totalWeight, 2)}%` }] : []),
                                          ]
                                        : [{ label: "Points", value: `${fmt(p!.earned, 2)} / ${fmt(p!.possible, 2)}` }]
                                }
                            />
                            {w && w.totalWeight > 100.001 && <p className="text-cq-small text-red-600">Weights add up to more than 100%. The result is still a weighted average, but check your syllabus.</p>}
                            <p className="text-xs text-cq-text-muted">
                                Letter grades use a common scale ({LETTER_SCALE.slice(0, 3).map((l) => `${l.letter} ${l.min}+`).join(", ")} …). Your school&apos;s cutoffs may differ.
                            </p>
                        </>
                    ) : (
                        <BigResult label="Current grade" value="—" note="Enter at least one grade and weight." />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
