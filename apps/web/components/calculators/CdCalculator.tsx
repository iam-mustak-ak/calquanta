"use client";

import { useState } from "react";
import { calculateCd, type CdCompounding } from "@workspace/financial-engines";
import { BigResult, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd } from "@/components/tools/ToolUi";

const TERMS = [3, 6, 9, 12, 18, 24, 36, 48, 60];

const termLabel = (m: number) => (m % 12 === 0 ? `${m / 12} year${m === 12 ? "" : "s"}` : `${m} months`);

export function CdCalculator() {
    const [deposit, setDeposit] = useState("10000");
    const [rate, setRate] = useState("4.25");
    const [rateType, setRateType] = useState<"apy" | "apr">("apy");
    const [compounding, setCompounding] = useState<CdCompounding>("daily");
    const [term, setTerm] = useState("12");
    const [taxRate, setTaxRate] = useState("");

    const d = num(deposit);
    const r = num(rate);
    const t = num(term);
    const valid = d !== null && d > 0 && r !== null && r >= 0 && r <= 30 && t !== null && t >= 1 && t <= 600;
    const res = valid
        ? calculateCd({ deposit: d!, rate: r!, rateIsApr: rateType === "apr", compounding, termMonths: t!, taxRate: num(taxRate) ?? 0 })
        : null;

    return (
        <ToolFrame
            title="CD Calculator"
            intro="See how much a certificate of deposit will earn by maturity. Enter the deposit, the bank's APY and the term to get your ending balance, total interest and interest after tax."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Field label="Deposit amount ($)"><NumberInput value={deposit} onChange={setDeposit} min={0} /></Field>
                    <Segmented name="cd-rate-type" legend="Rate quoted as" value={rateType} options={[{ value: "apy", label: "APY (most banks)" }, { value: "apr", label: "Interest rate (APR)" }]} onChange={setRateType} />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={rateType === "apy" ? "APY (%)" : "Interest rate (%)"}><NumberInput value={rate} onChange={setRate} min={0} max={30} /></Field>
                        <Field label="Compounding" hint={rateType === "apy" ? "APY already includes compounding." : "Used to convert the rate to APY."}>
                            <select className={INPUT_CLASS} value={compounding} onChange={(e) => setCompounding(e.target.value as CdCompounding)}>
                                <option value="daily">Daily</option>
                                <option value="monthly">Monthly</option>
                                <option value="quarterly">Quarterly</option>
                                <option value="annually">Annually</option>
                            </select>
                        </Field>
                        <Field label="Term">
                            <select className={INPUT_CLASS} value={TERMS.includes(Number(term)) ? term : "custom"} onChange={(e) => setTerm(e.target.value === "custom" ? "30" : e.target.value)}>
                                {TERMS.map((m) => <option key={m} value={m}>{termLabel(m)}</option>)}
                                <option value="custom">Other (months)</option>
                            </select>
                        </Field>
                        {!TERMS.includes(Number(term)) && (
                            <Field label="Term (months)"><NumberInput value={term} onChange={setTerm} min={1} max={600} step={1} /></Field>
                        )}
                    </div>
                    <Field label="Tax rate on interest (%)" hint="Optional: your federal + state bracket.">
                        <NumberInput value={taxRate} onChange={setTaxRate} min={0} max={60} placeholder="0" />
                    </Field>
                    {!valid && <p className="text-sm text-red-600">Enter a deposit, a rate up to 30% and a term of 1–600 months.</p>}
                </Panel>

                <ResultPanel>
                    {res ? (
                        <>
                            <BigResult label="Balance at maturity" value={usd.format(res.finalBalance)} note={`After ${termLabel(t!)} at ${res.apy}% APY`} />
                            <StatList
                                items={[
                                    { label: "Interest earned", value: usd.format(res.interest) },
                                    ...(res.tax > 0
                                        ? [
                                              { label: "Estimated tax on interest", value: usd.format(res.tax) },
                                              { label: "Interest after tax", value: usd.format(res.afterTaxInterest) },
                                          ]
                                        : []),
                                    { label: "APY", value: `${res.apy}%` },
                                    { label: `Equivalent rate (${compounding})`, value: `${res.apr}%` },
                                ]}
                            />
                            {res.schedule.length > 1 && (
                                <div>
                                    <h3 className="mb-2 text-cq-label text-cq-text">Growth by year</h3>
                                    <StatList items={res.schedule.map((row) => ({ label: termLabel(row.month), value: `${usd.format(row.balance)} (+${usd.format(row.interestToDate)})` }))} />
                                </div>
                            )}
                            <p className="text-xs text-cq-text-muted">Assumes interest stays in the CD until maturity and no early withdrawal. CD interest is taxed as ordinary income in the year it is credited, even if you don&apos;t withdraw it.</p>
                        </>
                    ) : (
                        <BigResult label="Balance at maturity" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
