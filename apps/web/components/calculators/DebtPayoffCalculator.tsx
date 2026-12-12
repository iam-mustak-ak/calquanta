"use client";

import { useState } from "react";
import { calculateDebtPayoff, type DebtInput, type DebtStrategy } from "@workspace/financial-engines";
import { BUTTON_CLASS, BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd0, useToday } from "@/components/tools/ToolUi";

interface Row {
    id: number;
    name: string;
    balance: string;
    apr: string;
    min: string;
}

const START: Row[] = [
    { id: 1, name: "Credit card", balance: "6500", apr: "24.9", min: "195" },
    { id: 2, name: "Store card", balance: "1200", apr: "29.9", min: "40" },
    { id: 3, name: "Car loan", balance: "9800", apr: "7.5", min: "310" },
    { id: 4, name: "Personal loan", balance: "3000", apr: "11", min: "110" },
];

const monthsLabel = (m: number) => {
    const y = Math.floor(m / 12);
    const r = m % 12;
    return [y ? `${y} yr` : "", r ? `${r} mo` : ""].filter(Boolean).join(" ") || "0 mo";
};

const payoffDate = (todayIso: string, months: number) => {
    const [y, m] = todayIso.split("-").map(Number);
    const d = new Date(y!, m! - 1 + months, 1);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export function DebtPayoffCalculator() {
    const [rows, setRows] = useState<Row[]>(START);
    const [budget, setBudget] = useState("900");
    const [strategy, setStrategy] = useState<DebtStrategy>("avalanche");
    const [nextId, setNextId] = useState(5);
    const today = useToday();

    const debts: DebtInput[] = rows
        .map((r) => ({ name: r.name.trim() || "Debt", balance: num(r.balance) ?? 0, apr: num(r.apr) ?? 0, minPayment: num(r.min) ?? 0 }))
        .filter((d) => d.balance > 0);
    const minTotal = debts.reduce((s, d) => s + d.minPayment, 0);
    const b = num(budget);
    const valid = debts.length > 0 && b !== null && b > 0 && b >= minTotal;

    const plan = valid ? calculateDebtPayoff(debts, b!, strategy) : null;
    const other = valid ? calculateDebtPayoff(debts, b!, strategy === "avalanche" ? "snowball" : "avalanche") : null;

    const update = (id: number, key: keyof Omit<Row, "id">, value: string) =>
        setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

    return (
        <ToolFrame
            title="Debt Snowball & Avalanche Calculator"
            intro="List your debts and your total monthly payment to see your debt-free date, total interest and payoff order. Compare the debt snowball (smallest balance first) with the debt avalanche (highest interest first)."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <fieldset className="space-y-3">
                        <legend className="mb-1 text-cq-label text-cq-text">Your debts</legend>
                        {rows.map((r, idx) => (
                            <div key={r.id} className="grid grid-cols-2 gap-2 rounded-cq-md border border-cq-border p-3 sm:grid-cols-[1.4fr_1fr_0.8fr_0.9fr_auto] sm:items-end">
                                <Field label="Name"><input className={INPUT_CLASS} value={r.name} onChange={(e) => update(r.id, "name", e.target.value)} /></Field>
                                <Field label="Balance ($)"><NumberInput value={r.balance} onChange={(v) => update(r.id, "balance", v)} min={0} /></Field>
                                <Field label="APR (%)"><NumberInput value={r.apr} onChange={(v) => update(r.id, "apr", v)} min={0} max={100} /></Field>
                                <Field label="Min. payment ($)"><NumberInput value={r.min} onChange={(v) => update(r.id, "min", v)} min={0} /></Field>
                                <button type="button" className={`${BUTTON_CLASS} justify-center`} aria-label={`Remove debt ${idx + 1}`} disabled={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}>
                                    Remove
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            className={BUTTON_CLASS}
                            disabled={rows.length >= 15}
                            onClick={() => {
                                setRows((rs) => [...rs, { id: nextId, name: `Debt ${rs.length + 1}`, balance: "", apr: "", min: "" }]);
                                setNextId((n) => n + 1);
                            }}
                        >
                            + Add debt
                        </button>
                    </fieldset>
                    <Field label="Total monthly payment ($)" hint={`Minimums add up to ${usd0.format(minTotal)}. Anything above that is your extra payment.`}>
                        <NumberInput value={budget} onChange={setBudget} min={0} />
                    </Field>
                    <Segmented
                        name="debt-strategy"
                        legend="Strategy"
                        value={strategy}
                        options={[{ value: "avalanche", label: "Avalanche (highest APR first)" }, { value: "snowball", label: "Snowball (smallest balance first)" }]}
                        onChange={setStrategy}
                    />
                    {b !== null && b < minTotal && <p className="text-sm text-red-600">Your monthly payment must be at least the minimums ({usd0.format(minTotal)}).</p>}
                </Panel>

                <ResultPanel>
                    {plan && other ? (
                        plan.paidOff ? (
                            <>
                                <BigResult label="Debt-free in" value={monthsLabel(plan.months)} note={today ? `Around ${payoffDate(today, plan.months)} with the ${strategy}` : `With the ${strategy}`} />
                                <StatList
                                    items={[
                                        { label: "Total interest", value: usd0.format(plan.totalInterest) },
                                        { label: "Total paid", value: usd0.format(plan.totalPaid) },
                                        { label: "Extra over minimums", value: `${usd0.format(b! - minTotal)}/month` },
                                        {
                                            label: `vs ${other.strategy}`,
                                            value:
                                                Math.abs(other.totalInterest - plan.totalInterest) < 1 && other.months === plan.months
                                                    ? "Same result"
                                                    : `${plan.totalInterest <= other.totalInterest ? "saves" : "costs"} ${usd0.format(Math.abs(other.totalInterest - plan.totalInterest))} · ${other.months > plan.months ? `${other.months - plan.months} mo sooner` : other.months < plan.months ? `${plan.months - other.months} mo later` : "same payoff date"}`,
                                        },
                                    ]}
                                />
                                <div>
                                    <h3 className="mb-2 text-cq-label text-cq-text">Payoff order</h3>
                                    <ol className="space-y-1.5 text-cq-small">
                                        {plan.order.map((o, i) => (
                                            <li key={o.name + i} className="flex justify-between gap-3 border-b border-cq-blue/10 pb-1.5">
                                                <span><span className="font-semibold">{i + 1}.</span> {o.name}</span>
                                                <span className="tabular-nums text-cq-text-muted">month {o.paidOffMonth} · {usd0.format(o.interestPaid)} interest</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                                <p className="text-xs text-cq-text-muted">Assumes fixed APRs, no new charges and interest charged monthly at APR ÷ 12. Card issuers calculate interest daily, so actual figures differ slightly.</p>
                            </>
                        ) : (
                            <BigResult label="Debt-free in" value="Over 50 years" note="Your payment barely covers the interest. Increase your monthly payment." />
                        )
                    ) : (
                        <BigResult label="Debt-free in" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
