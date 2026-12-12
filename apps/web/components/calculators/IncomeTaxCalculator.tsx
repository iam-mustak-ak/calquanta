"use client";

import { useMemo, useState } from "react";
import {
    calculateIncomeTax,
    type IncomeTaxFilingStatus,
    type TaxYear,
} from "@workspace/financial-engines";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, INPUT_CLASS, num, usd0 } from "@/components/tools/ToolUi";

const YEARS: { value: "2027" | "2026"; label: string }[] = [
    { value: "2027", label: "2027 (filed in 2028)" },
    { value: "2026", label: "2026 (filed in 2027)" },
];

const STATUSES: { value: IncomeTaxFilingStatus; label: string }[] = [
    { value: "single", label: "Single" },
    { value: "married_filing_jointly", label: "Married filing jointly" },
    { value: "married_filing_separately", label: "Married filing separately" },
    { value: "head_of_household", label: "Head of household" },
];

const pct = (n: number) => `${n.toLocaleString("en-US", { maximumFractionDigits: 1 })}%`;
const range = (from: number, to: number) =>
    to === Infinity ? `Over ${usd0.format(from)}` : `${usd0.format(from)} – ${usd0.format(to)}`;

export function IncomeTaxCalculator() {
    const [year, setYear] = useState<"2027" | "2026">("2027");
    const [status, setStatus] = useState<IncomeTaxFilingStatus>("single");
    const [income, setIncome] = useState("85000");
    const [adjustments, setAdjustments] = useState("0");
    const [itemized, setItemized] = useState("0");
    const [age65, setAge65] = useState("0");
    const [blind, setBlind] = useState("0");
    const [children, setChildren] = useState("0");
    const [withheld, setWithheld] = useState("");

    const joint = status === "married_filing_jointly";
    const maxPeople = joint ? 2 : 1;

    const gross = num(income);
    const valid = gross !== null && gross >= 0;

    const result = useMemo(() => {
        if (!valid) return null;
        const w = num(withheld);
        return calculateIncomeTax({
            taxYear: Number(year) as TaxYear,
            filingStatus: status,
            grossIncome: gross!,
            adjustments: num(adjustments) ?? 0,
            itemizedDeductions: num(itemized) ?? 0,
            filersAge65: Math.min(Number(age65), maxPeople),
            filersBlind: Math.min(Number(blind), maxPeople),
            qualifyingChildren: num(children) ?? 0,
            taxWithheld: w === null ? undefined : w,
        });
    }, [valid, gross, year, status, adjustments, itemized, age65, blind, children, withheld, maxPeople]);

    const peopleOptions = Array.from({ length: maxPeople + 1 }, (_, i) => i);
    const refund = result?.refundOrOwed ?? null;

    return (
        <ToolFrame
            title={`Income Tax Calculator ${year}`}
            intro="Estimate your federal income tax with the official IRS brackets and standard deduction. See your tax bracket, effective tax rate, child tax credit, and whether you can expect a refund."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented name="tax-year" legend="Tax year" value={year} options={YEARS} onChange={setYear} />
                    <Field label="Filing status" hint="Qualifying surviving spouses use the married filing jointly brackets.">
                        <select className={INPUT_CLASS} value={status} onChange={(e) => setStatus(e.target.value as IncomeTaxFilingStatus)}>
                            {STATUSES.map((s) => (
                                <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                        </select>
                    </Field>
                    <Field label="Annual income ($)" hint="Wages, salary, self-employment profit, interest and other ordinary income.">
                        <NumberInput value={income} onChange={setIncome} min={0} />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Pre-tax deductions ($)" hint="401(k), HSA, traditional IRA, etc.">
                            <NumberInput value={adjustments} onChange={setAdjustments} min={0} />
                        </Field>
                        <Field label="Itemized deductions ($)" hint="Used only if larger than the standard deduction.">
                            <NumberInput value={itemized} onChange={setItemized} min={0} />
                        </Field>
                        <Field label={joint ? "Filers age 65 or older" : "Age 65 or older"}>
                            <select className={INPUT_CLASS} value={Math.min(Number(age65), maxPeople)} onChange={(e) => setAge65(e.target.value)}>
                                {peopleOptions.map((n) => <option key={n} value={n}>{joint ? n : n ? "Yes" : "No"}</option>)}
                            </select>
                        </Field>
                        <Field label={joint ? "Filers who are blind" : "Legally blind"}>
                            <select className={INPUT_CLASS} value={Math.min(Number(blind), maxPeople)} onChange={(e) => setBlind(e.target.value)}>
                                {peopleOptions.map((n) => <option key={n} value={n}>{joint ? n : n ? "Yes" : "No"}</option>)}
                            </select>
                        </Field>
                        <Field label="Children under 17" hint="For the child tax credit.">
                            <NumberInput value={children} onChange={setChildren} min={0} max={20} step={1} />
                        </Field>
                        <Field label="Federal tax withheld ($)" hint="Optional: from your W-2 (box 2) or paystubs.">
                            <NumberInput value={withheld} onChange={setWithheld} min={0} placeholder="Optional" />
                        </Field>
                    </div>
                    {!valid && <p className="text-sm text-red-600">Enter your annual income.</p>}
                </Panel>

                <ResultPanel>
                    {result ? (
                        <>
                            <BigResult
                                label={`Estimated federal income tax (${year})`}
                                value={result.totalTax < 0 ? `−${usd0.format(-result.totalTax)}` : usd0.format(result.totalTax)}
                                note={result.totalTax < 0 ? "Negative: the refundable child tax credit exceeds your tax." : `Tax bracket ${pct(result.marginalRate)} · effective rate ${pct(result.effectiveRate)}`}
                            />
                            {refund !== null && (
                                <p className={`rounded-cq-md px-3 py-2 text-cq-small font-semibold ${refund >= 0 ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" : "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200"}`}>
                                    {refund >= 0 ? `Estimated refund: ${usd0.format(refund)}` : `Estimated amount owed: ${usd0.format(-refund)}`}
                                </p>
                            )}
                            <StatList
                                items={[
                                    { label: "Gross income", value: usd0.format(gross!) },
                                    { label: "Adjusted gross income (AGI)", value: usd0.format(result.adjustedGrossIncome) },
                                    { label: result.deductionType === "itemized" ? "Itemized deductions" : "Standard deduction", value: `−${usd0.format(result.deductionUsed - result.seniorDeduction)}` },
                                    ...(result.seniorDeduction > 0 ? [{ label: "Senior deduction (65+)", value: `−${usd0.format(result.seniorDeduction)}` }] : []),
                                    { label: "Taxable income", value: usd0.format(result.taxableIncome) },
                                    { label: "Tax before credits", value: usd0.format(result.taxBeforeCredits) },
                                    ...(result.childTaxCredit + result.refundableChildTaxCredit > 0
                                        ? [{ label: "Child tax credit", value: `−${usd0.format(result.childTaxCredit + result.refundableChildTaxCredit)}` }]
                                        : []),
                                    { label: "Marginal tax rate", value: pct(result.marginalRate) },
                                    { label: "Effective tax rate", value: pct(result.effectiveRate) },
                                ]}
                            />
                            <div>
                                <h3 className="mb-2 text-cq-label text-cq-text">Tax in each bracket</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-cq-small tabular-nums">
                                        <thead>
                                            <tr className="border-b border-cq-blue/20 text-cq-text-muted">
                                                <th scope="col" className="py-1.5 pr-3 font-semibold">Rate</th>
                                                <th scope="col" className="py-1.5 pr-3 font-semibold">Taxable income range</th>
                                                <th scope="col" className="py-1.5 pr-3 text-right font-semibold">Taxed</th>
                                                <th scope="col" className="py-1.5 text-right font-semibold">Tax</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {result.brackets.map((b) => (
                                                <tr key={b.rate} className={`border-b border-cq-blue/10 ${b.taxedAmount > 0 ? "text-cq-text" : "text-cq-text-muted"}`}>
                                                    <td className="py-1.5 pr-3 font-semibold">{pct(b.rate * 100)}</td>
                                                    <td className="py-1.5 pr-3">{range(b.from, b.to)}</td>
                                                    <td className="py-1.5 pr-3 text-right">{usd0.format(b.taxedAmount)}</td>
                                                    <td className="py-1.5 text-right">{usd0.format(b.tax)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <p className="text-xs text-cq-text-muted">
                                Federal income tax only. It excludes state tax, FICA, self-employment tax, capital gains rates and other credits. This is an estimate, not tax advice.
                            </p>
                        </>
                    ) : (
                        <BigResult label="Estimated federal income tax" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
