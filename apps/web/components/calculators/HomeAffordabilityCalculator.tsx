"use client";

import { useState } from "react";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd0 } from "@/components/tools/ToolUi";
import { maxHomePrice } from "@/lib/affordability";

const RULES = [
    { value: "conservative", label: "Conservative 28/36", front: 28, back: 36 },
    { value: "standard", label: "FHA 31/43", front: 31, back: 43 },
    { value: "stretch", label: "Stretch 36/45", front: 36, back: 45 },
] as const;
type Rule = (typeof RULES)[number]["value"];

export function HomeAffordabilityCalculator() {
    const [income, setIncome] = useState("100000");
    const [debts, setDebts] = useState("500");
    const [down, setDown] = useState("60000");
    const [rate, setRate] = useState("6.5");
    const [term, setTerm] = useState("30");
    const [tax, setTax] = useState("1.1");
    const [insurance, setInsurance] = useState("1800");
    const [hoa, setHoa] = useState("0");
    const [pmi, setPmi] = useState("0.5");
    const [rule, setRule] = useState<Rule>("conservative");

    const ruleDef = RULES.find((r) => r.value === rule)!;
    const values = [income, debts, down, rate, term, tax, insurance, hoa, pmi].map(num);
    const valid = values.every((v) => v !== null && v >= 0) && (values[4] ?? 0) > 0;
    const result = valid
        ? maxHomePrice({
              annualIncome: values[0]!,
              monthlyDebts: values[1]!,
              downPayment: values[2]!,
              ratePct: values[3]!,
              years: values[4]!,
              propertyTaxPct: values[5]!,
              insuranceAnnual: values[6]!,
              hoaMonthly: values[7]!,
              pmiPct: values[8]!,
              frontEndPct: ruleDef.front,
              backEndPct: ruleDef.back,
          })
        : null;

    return (
        <ToolFrame
            title="Home Affordability Calculator"
            intro="How much house can you afford? Enter your income, monthly debts and down payment to estimate your maximum home price and monthly payment using lender debt-to-income rules."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Annual gross income ($)"><NumberInput value={income} onChange={setIncome} min={0} /></Field>
                        <Field label="Monthly debt payments ($)" hint="Car, student loan, card minimums"><NumberInput value={debts} onChange={setDebts} min={0} /></Field>
                        <Field label="Down payment ($)"><NumberInput value={down} onChange={setDown} min={0} /></Field>
                        <Field label="Interest rate (%)"><NumberInput value={rate} onChange={setRate} min={0} /></Field>
                        <Field label="Loan term (years)"><NumberInput value={term} onChange={setTerm} min={1} step={1} /></Field>
                        <Field label="Property tax (% per year)"><NumberInput value={tax} onChange={setTax} min={0} /></Field>
                        <Field label="Home insurance ($ per year)"><NumberInput value={insurance} onChange={setInsurance} min={0} /></Field>
                        <Field label="HOA fees ($ per month)"><NumberInput value={hoa} onChange={setHoa} min={0} /></Field>
                        <Field label="PMI (% of loan per year)" hint="Applies under 20% down"><NumberInput value={pmi} onChange={setPmi} min={0} /></Field>
                    </div>
                    <Segmented name="dti-rule" legend="Debt-to-income rule" value={rule} options={RULES.map((r) => ({ value: r.value, label: r.label }))} onChange={setRule} />
                </Panel>

                <ResultPanel>
                    <BigResult
                        label="You can afford a home up to"
                        value={result ? usd0.format(result.price) : "—"}
                        note={result ? `Estimated monthly payment ${usd0.format(result.totalPayment)}` : "Enter valid, non-negative values."}
                    />
                    {result && (
                        <>
                            <StatList
                                items={[
                                    { label: "Loan amount", value: usd0.format(result.loan) },
                                    { label: "Down payment", value: `${usd0.format(values[2]!)} (${result.price > 0 ? ((values[2]! / result.price) * 100).toFixed(1) : "0"}%)` },
                                    { label: "Principal & interest", value: usd0.format(result.principalInterest) },
                                    { label: "Property tax", value: usd0.format(result.tax) },
                                    { label: "Home insurance", value: usd0.format(result.insurance) },
                                    { label: "HOA", value: usd0.format(result.hoa) },
                                    { label: "PMI", value: usd0.format(result.pmi) },
                                ]}
                            />
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                Limited by the {result.limitedBy === "front-end" ? `${ruleDef.front}% housing-cost` : `${ruleDef.back}% total-debt`} limit: up to {usd0.format(result.maxHousingPayment)} a month for housing. Estimate only; lenders also weigh credit score, reserves and loan type.
                            </p>
                        </>
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
