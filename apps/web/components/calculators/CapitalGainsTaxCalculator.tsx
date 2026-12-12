"use client";

import { useState } from "react";
import {
    calculateCapitalGainsTax,
    type IncomeTaxFilingStatus,
    type TaxYear,
} from "@workspace/financial-engines";
import { BigResult, CHECKBOX_CLASS, Field, INPUT_CLASS, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd0 } from "@/components/tools/ToolUi";

const YEARS: { value: "2026" | "2027"; label: string }[] = [
    { value: "2026", label: "2026 (filed in 2027)" },
    { value: "2027", label: "2027 (filed in 2028)" },
];

const STATUSES: { value: IncomeTaxFilingStatus; label: string }[] = [
    { value: "single", label: "Single" },
    { value: "married_filing_jointly", label: "Married filing jointly" },
    { value: "married_filing_separately", label: "Married filing separately" },
    { value: "head_of_household", label: "Head of household" },
];

const HOLDING: { value: "long" | "short"; label: string }[] = [
    { value: "long", label: "More than 1 year" },
    { value: "short", label: "1 year or less" },
];

const pct = (n: number) => `${n.toLocaleString("en-US", { maximumFractionDigits: 1 })}%`;
const money = (n: number) => (n < 0 ? `−${usd0.format(-n)}` : usd0.format(n));

export function CapitalGainsTaxCalculator() {
    const [year, setYear] = useState<"2026" | "2027">("2026");
    const [status, setStatus] = useState<IncomeTaxFilingStatus>("single");
    const [holding, setHolding] = useState<"long" | "short">("long");
    const [basis, setBasis] = useState("20000");
    const [sale, setSale] = useState("35000");
    const [costs, setCosts] = useState("0");
    const [income, setIncome] = useState("75000");
    const [adjustments, setAdjustments] = useState("0");
    const [stateRate, setStateRate] = useState("0");
    const [home, setHome] = useState(false);

    const b = num(basis);
    const s = num(sale);
    const i = num(income);
    const valid = b !== null && b >= 0 && s !== null && s >= 0 && i !== null && i >= 0;
    const longTerm = holding === "long";

    const r = valid
        ? calculateCapitalGainsTax({
              taxYear: Number(year) as TaxYear,
              filingStatus: status,
              costBasis: b!,
              salePrice: s!,
              sellingCosts: num(costs) ?? 0,
              longTerm,
              otherIncome: i!,
              adjustments: num(adjustments) ?? 0,
              primaryHome: home,
              stateTaxRate: num(stateRate) ?? 0,
          })
        : null;

    const isLoss = r !== null && r.gain < 0;

    return (
        <ToolFrame
            title={`Capital Gains Tax Calculator ${year}`}
            intro="Estimate the tax on selling stocks, crypto, real estate or other investments. See your 0%, 15% or 20% long-term rate, short-term tax at ordinary rates, the 3.8% net investment income tax and your profit after tax."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented name="cg-year" legend="Tax year of the sale" value={year} options={YEARS} onChange={setYear} />
                    <Segmented name="cg-holding" legend="How long you owned it" value={holding} options={HOLDING} onChange={setHolding} />
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Purchase price ($)" hint="Cost basis, incl. buying fees and improvements.">
                            <NumberInput value={basis} onChange={setBasis} min={0} />
                        </Field>
                        <Field label="Sale price ($)">
                            <NumberInput value={sale} onChange={setSale} min={0} />
                        </Field>
                        <Field label="Selling costs ($)" hint="Commissions, closing costs.">
                            <NumberInput value={costs} onChange={setCosts} min={0} />
                        </Field>
                    </div>
                    <Field label="Filing status">
                        <select className={INPUT_CLASS} value={status} onChange={(e) => setStatus(e.target.value as IncomeTaxFilingStatus)}>
                            {STATUSES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Other annual income ($)" hint="Wages and other income, excluding this sale.">
                            <NumberInput value={income} onChange={setIncome} min={0} />
                        </Field>
                        <Field label="Pre-tax deductions ($)" hint="401(k), HSA, etc.">
                            <NumberInput value={adjustments} onChange={setAdjustments} min={0} />
                        </Field>
                        <Field label="State tax rate (%)" hint="0 for states with no income tax.">
                            <NumberInput value={stateRate} onChange={setStateRate} min={0} max={15} />
                        </Field>
                    </div>
                    <label className="flex items-start gap-3 text-cq-small text-cq-text">
                        <input type="checkbox" className={CHECKBOX_CLASS} checked={home} onChange={(e) => setHome(e.target.checked)} />
                        <span>
                            This is my main home and I owned and lived in it for at least 2 of the last 5 years
                            <span className="block text-cq-caption text-cq-text-muted">Excludes up to $250,000 of gain ($500,000 if married filing jointly).</span>
                        </span>
                    </label>
                    {!valid && <p className="text-sm text-red-600">Enter the purchase price, sale price and your other income.</p>}
                </Panel>

                <ResultPanel>
                    {r ? (
                        isLoss ? (
                            <>
                                <BigResult
                                    label="Capital loss"
                                    value={money(r.gain)}
                                    note={home ? "A loss on the sale of your personal home is not tax-deductible." : `You can deduct ${usd0.format(r.lossDeducted)} from other income this year, saving about ${usd0.format(-r.federalTax)} in federal tax.`}
                                />
                                <StatList
                                    items={[
                                        { label: "Loss deducted this year", value: usd0.format(r.lossDeducted) },
                                        { label: "Carried forward to future years", value: usd0.format(r.lossCarryover) },
                                        { label: "Estimated federal tax saved", value: usd0.format(-r.federalTax) },
                                    ]}
                                />
                                <p className="text-xs text-cq-text-muted">Losses first offset other capital gains in the same year. Up to $3,000 ($1,500 if married filing separately) of any remaining loss offsets ordinary income, and the rest carries forward with no time limit. Losses on a personal home are not deductible.</p>
                            </>
                        ) : (
                            <>
                                <BigResult
                                    label={`Estimated tax on the ${longTerm ? "long-term" : "short-term"} gain`}
                                    value={usd0.format(r.totalTax)}
                                    note={`Effective rate ${pct(r.effectiveRate)} · next dollar of gain taxed at ${pct(r.marginalRate)} federal`}
                                />
                                <StatList
                                    items={[
                                        { label: "Capital gain", value: usd0.format(r.gain) },
                                        ...(r.homeExclusion > 0 ? [{ label: "Home sale exclusion", value: `−${usd0.format(r.homeExclusion)}` }] : []),
                                        { label: "Taxable gain", value: usd0.format(r.taxableGain) },
                                        ...(longTerm
                                            ? [
                                                  { label: "Taxed at 0%", value: usd0.format(r.taxedAt0) },
                                                  { label: "Taxed at 15%", value: usd0.format(r.taxedAt15) },
                                                  { label: "Taxed at 20%", value: usd0.format(r.taxedAt20) },
                                              ]
                                            : []),
                                        { label: longTerm ? "Federal capital gains tax" : "Federal income tax (ordinary rates)", value: usd0.format(r.federalTax) },
                                        { label: "Net investment income tax (3.8%)", value: usd0.format(r.niit) },
                                        { label: "State tax", value: usd0.format(r.stateTax) },
                                        { label: "Net proceeds after tax", value: usd0.format(r.netProceeds) },
                                        { label: "Profit after tax", value: usd0.format(r.profitAfterTax) },
                                    ]}
                                />
                                {!longTerm && r.gain > 0 && (
                                    <p className="text-cq-small text-cq-text-muted">
                                        Short-term gains are taxed like wages. Holding for more than a year would make this a long-term gain with 0%, 15% or 20% rates.
                                    </p>
                                )}
                                <p className="text-xs text-cq-text-muted">
                                    Assumes the standard deduction and no other capital gains or losses. Excludes the 25% rate on depreciation recapture, the 28% rate on collectibles, and AMT. This is an estimate, not tax advice.
                                </p>
                            </>
                        )
                    ) : (
                        <BigResult label="Estimated capital gains tax" value="—" />
                    )}
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
