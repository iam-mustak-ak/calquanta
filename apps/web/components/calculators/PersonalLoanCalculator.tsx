"use client";

import { useState } from "react";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd, usd0 } from "@/components/tools/ToolUi";
import { aprWithFee, monthlyPayment, yearlySchedule } from "@/lib/loan";

export function PersonalLoanCalculator() {
    const [amount, setAmount] = useState("15000");
    const [rate, setRate] = useState("12");
    const [term, setTerm] = useState("5");
    const [unit, setUnit] = useState<"years" | "months">("years");
    const [fee, setFee] = useState("3");

    const p = num(amount);
    const r = num(rate);
    const t = num(term);
    const f = num(fee) ?? 0;
    const months = t === null ? null : Math.round(unit === "years" ? t * 12 : t);
    const valid = p !== null && p > 0 && r !== null && r >= 0 && r <= 100 && months !== null && months >= 1 && months <= 600 && f >= 0 && f < 100;

    const payment = valid ? monthlyPayment(p, r, months) : null;
    const totalPaid = payment !== null ? payment * months! : null;
    const totalInterest = totalPaid !== null ? totalPaid - p! : null;
    const feeAmount = valid ? (p * f) / 100 : 0;
    const apr = valid ? aprWithFee(p, r, months, f) : null;
    const schedule = valid ? yearlySchedule(p, r, months) : [];

    return (
        <ToolFrame
            title="Personal Loan Calculator"
            intro="Estimate your monthly payment, total interest and true APR for a personal loan. Include an origination fee to see the real cost and the cash you will receive."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Loan amount ($)"><NumberInput value={amount} onChange={setAmount} min={0} /></Field>
                    <Field label="Interest rate (% per year)"><NumberInput value={rate} onChange={setRate} min={0} max={100} /></Field>
                    <div className="grid grid-cols-[1fr_auto] items-end gap-3">
                        <Field label="Loan term"><NumberInput value={term} onChange={setTerm} min={1} /></Field>
                        <Segmented name="term-unit" legend="Unit" value={unit} onChange={setUnit} options={[{ value: "years", label: "Years" }, { value: "months", label: "Months" }]} />
                    </div>
                    <Field label="Origination fee (%)" hint="Often 0–10%, deducted from the money you receive."><NumberInput value={fee} onChange={setFee} min={0} max={99} /></Field>
                    {!valid && <p className="text-sm text-red-600">Enter a positive amount, a rate from 0 to 100% and a term up to 50 years.</p>}
                </Panel>

                <ResultPanel>
                    <BigResult label="Monthly payment" value={payment !== null ? usd.format(payment) : "—"} note={valid ? `${months} payments` : undefined} />
                    {valid && (
                        <StatList
                            items={[
                                { label: "Total interest", value: usd.format(totalInterest!) },
                                { label: "Origination fee", value: usd.format(feeAmount) },
                                { label: "Total cost of the loan", value: usd.format(totalInterest! + feeAmount) },
                                { label: "Total of payments", value: usd.format(totalPaid!) },
                                { label: "Cash you receive", value: usd.format(p! - feeAmount) },
                                { label: "APR including fee", value: `${apr!.toFixed(2)}%` },
                            ]}
                        />
                    )}
                </ResultPanel>
            </div>

            {schedule.length > 0 && (
                <Panel className="mt-6">
                    <h2 className="text-lg font-bold">Payoff schedule by year</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-sm tabular-nums">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-800">
                                    <th scope="col" className="py-2 pr-4 text-left">Year</th>
                                    <th scope="col" className="py-2 pr-4">Principal paid</th>
                                    <th scope="col" className="py-2 pr-4">Interest paid</th>
                                    <th scope="col" className="py-2">Balance left</th>
                                </tr>
                            </thead>
                            <tbody>
                                {schedule.map((row) => (
                                    <tr key={row.year} className="border-b border-slate-100 dark:border-slate-900">
                                        <td className="py-2 pr-4 text-left">{row.year}</td>
                                        <td className="py-2 pr-4">{usd0.format(row.principal)}</td>
                                        <td className="py-2 pr-4">{usd0.format(row.interest)}</td>
                                        <td className="py-2">{usd0.format(row.balance)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Panel>
            )}
        </ToolFrame>
    );
}
