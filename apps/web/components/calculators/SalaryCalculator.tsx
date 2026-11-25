"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { InputField } from "@/components/calculators/FinanceCalculator";
import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateAnnualSalary,
    calculateSalary,
    SalaryFrequency,
    SalaryInput,
} from "@workspace/financial-engines";
import { Banknote, RotateCcw } from "@/components/content-icons";
import { useId, useMemo, useState } from "react";
import {
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

const COLORS = ["#10b981", "#ef4444", "#f59e0b", "#3b82f6"]; // Net Pay, Fed Tax, FICA, State Tax

export function SalaryCalculator() {
    const [amount, setAmount] = useState<string>("75000");
    const [frequency, setFrequency] = useState<SalaryFrequency>("year");
    const [hoursPerWeek, setHoursPerWeek] = useState<string>("40");
    const [daysPerWeek, setDaysPerWeek] = useState<string>("5");
    const [holidays, setHolidays] = useState<string>("0");
    const [vacation, setVacation] = useState<string>("0");

    const [filingStatus, setFilingStatus] = useState<
        "single" | "married_filing_jointly" | "head_of_household"
    >("single");
    const [stateTaxRate, setStateTaxRate] = useState<string>("0");
    const [preTaxDeductions, setPreTaxDeductions] = useState<string>("0");
    const [postTaxDeductions, setPostTaxDeductions] = useState<string>("0");

    const amountId = useId();
    const frequencyId = useId();
    const filingStatusId = useId();

    const result = useMemo(() => {
        const salaryAmount = parseFloat(amount);
        const hours = parseFloat(hoursPerWeek);
        const days = parseFloat(daysPerWeek);
        const holidayDays = parseFloat(holidays) || 0;
        const vacationDays = parseFloat(vacation) || 0;

        const stateRate = parseFloat(stateTaxRate) || 0;
        const preTax = parseFloat(preTaxDeductions) || 0;
        const postTax = parseFloat(postTaxDeductions) || 0;

        if (!isNaN(salaryAmount) && salaryAmount > 0) {
            const annualSalary = calculateAnnualSalary({
                amount: salaryAmount,
                frequency,
                hoursPerWeek: hours,
                daysPerWeek: days,
                holidaysPerYear: holidayDays,
                vacationDaysPerYear: vacationDays,
            });

            const input: SalaryInput = {
                annualSalary,
                filingStatus,
                stateTaxRate: stateRate,
                preTaxDeductions: preTax,
                postTaxDeductions: postTax,
            };

            return calculateSalary(input);
        }
        return null;
    }, [
        amount,
        frequency,
        hoursPerWeek,
        daysPerWeek,
        holidays,
        vacation,
        filingStatus,
        stateTaxRate,
        preTaxDeductions,
        postTaxDeductions,
    ]);

    const handleClear = () => {
        setAmount("75000");
        setFrequency("year");
        setHoursPerWeek("40");
        setDaysPerWeek("5");
        setHolidays("0");
        setVacation("0");
        setFilingStatus("single");
        setStateTaxRate("0");
        setPreTaxDeductions("0");
        setPostTaxDeductions("0");
    };

    const formatMoney = (val: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(val);

    const chartData = result
        ? [
              { name: "Net Pay", value: result.netPay.annual },
              { name: "Federal Tax", value: result.federalTax.annual },
              { name: "FICA Tax", value: result.ficaTax.annual },
              { name: "State Tax", value: result.stateTax.annual },
          ].filter((item) => item.value > 0)
        : [];

    return (
        <div className="cq-tool">
            <ToolHeader
                title="US Take-Home Pay Calculator"
                intro="Calculate your take-home pay based on your annual salary, filing status, and location. See exactly where your money goes."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Input Section */}
                <div className="cq-tool-panel lg:col-span-4 h-fit">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-cq-text">
                            Your Salary
                        </h2>
                        <div className="flex gap-4 print:hidden">
                            <button
                                onClick={handleClear}
                                className="text-xs text-cq-text-muted hover:text-cq-text underline flex items-center gap-1"
                            >
                                <RotateCcw className="w-3 h-3" /> Reset
                            </button>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-4">
                            <label
                                htmlFor={amountId}
                                className="text-xs font-bold text-cq-text-muted uppercase block"
                            >
                                Salary Amount
                            </label>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cq-text-muted">
                                        $
                                    </span>
                                    <input
                                        id={amountId}
                                        type="number"
                                        value={amount}
                                        onChange={(e) =>
                                            setAmount(e.target.value)
                                        }
                                        className="cq-tool-input pl-7 pr-3"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div className="w-32">
                                    <label
                                        htmlFor={frequencyId}
                                        className="sr-only"
                                    >
                                        Frequency
                                    </label>
                                    <select
                                        id={frequencyId}
                                        value={frequency}
                                        onChange={(e) =>
                                            setFrequency(
                                                e.target
                                                    .value as SalaryFrequency,
                                            )
                                        }
                                        className="cq-tool-input"
                                    >
                                        <option value="year">Year</option>
                                        <option value="month">Month</option>
                                        <option value="bi-weekly">
                                            Bi-Weekly
                                        </option>
                                        <option value="weekly">Weekly</option>
                                        <option value="day">Day</option>
                                        <option value="hour">Hour</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <InputField
                                label="Hours per week"
                                value={hoursPerWeek}
                                onChange={setHoursPerWeek}
                                placeholder="40"
                            />
                            <InputField
                                label="Days per week"
                                value={daysPerWeek}
                                onChange={setDaysPerWeek}
                                placeholder="5"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <InputField
                                label="Holidays per year"
                                value={holidays}
                                onChange={setHolidays}
                                placeholder="0"
                            />
                            <InputField
                                label="Vacation days per year"
                                value={vacation}
                                onChange={setVacation}
                                placeholder="0"
                            />
                        </div>

                        <div className="space-y-2 pt-4 border-t border-slate-100">
                            <label
                                htmlFor={filingStatusId}
                                className="text-xs font-bold text-cq-text-muted uppercase"
                            >
                                Filing Status
                            </label>
                            <select
                                id={filingStatusId}
                                value={filingStatus}
                                onChange={(e) =>
                                    setFilingStatus(
                                        e.target.value as
                                            | "single"
                                            | "married_filing_jointly"
                                            | "head_of_household",
                                    )
                                }
                                className="cq-tool-input"
                            >
                                <option value="single">Single</option>
                                <option value="married_filing_jointly">
                                    Married Filing Jointly
                                </option>
                                <option value="head_of_household">
                                    Head of Household
                                </option>
                            </select>
                        </div>

                        <InputField
                            label="State Tax Rate (%)"
                            value={stateTaxRate}
                            onChange={setStateTaxRate}
                            placeholder="e.g. 5.0"
                            hint="Estimated average rate"
                        />

                        <div className="pt-4 border-t border-slate-100 space-y-5">
                            <InputField
                                label="Pre-Tax Deductions (Annual $)"
                                value={preTaxDeductions}
                                onChange={setPreTaxDeductions}
                                placeholder="e.g. 401k, Health Insurance"
                            />
                            <InputField
                                label="Post-Tax Deductions (Annual $)"
                                value={postTaxDeductions}
                                onChange={setPostTaxDeductions}
                                placeholder="e.g. Roth IRA"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-8 space-y-6">
                    {result ? (
                        <>
                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <SummaryCard
                                    label="Annual Net Pay"
                                    value={formatMoney(result.netPay.annual)}
                                    color="text-emerald-700"
                                    highlight
                                />
                                <SummaryCard
                                    label="Effective Tax Rate"
                                    value={`${result.effectiveTaxRate.toFixed(1)}%`}
                                    subtext={`Marginal Rate: ${result.marginalTaxRate.toFixed(1)}%`}
                                />
                            </div>

                            {/* Detailed Breakdown Table */}
                            <div className="cq-tool-panel overflow-hidden">
                                <div className="p-6 border-b border-slate-100">
                                    <h3 className="font-bold text-cq-text">
                                        Paycheck Breakdown
                                    </h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 text-cq-text-muted uppercase text-[10px] font-bold">
                                            <tr>
                                                <th className="px-6 py-3">
                                                    Frequency
                                                </th>
                                                <th className="px-6 py-3 text-right">
                                                    Gross Pay
                                                </th>
                                                <th className="px-6 py-3 text-right text-red-700">
                                                    Taxes
                                                </th>
                                                <th className="px-6 py-3 text-right text-emerald-600">
                                                    Take Home
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            <TableRow
                                                label="Annually"
                                                gross={result.grossPay.annual}
                                                tax={result.totalTax.annual}
                                                net={result.netPay.annual}
                                            />
                                            <TableRow
                                                label="Monthly"
                                                gross={result.grossPay.monthly}
                                                tax={result.totalTax.monthly}
                                                net={result.netPay.monthly}
                                            />
                                            <TableRow
                                                label="Semi-Monthly"
                                                gross={
                                                    result.grossPay.semiMonthly
                                                }
                                                tax={
                                                    result.totalTax.semiMonthly
                                                }
                                                net={result.netPay.semiMonthly}
                                            />
                                            <TableRow
                                                label="Bi-Weekly"
                                                gross={result.grossPay.biWeekly}
                                                tax={result.totalTax.biWeekly}
                                                net={result.netPay.biWeekly}
                                            />
                                            <TableRow
                                                label="Weekly"
                                                gross={result.grossPay.weekly}
                                                tax={result.totalTax.weekly}
                                                net={result.netPay.weekly}
                                            />
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Chart & Tax Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="cq-tool-panel flex flex-col justify-center items-center">
                                    <h3 className="text-sm font-bold text-cq-text-muted uppercase mb-4 w-full text-left">
                                        Where Your Money Goes
                                    </h3>
                                    <div className="h-64 w-full">
                                        <ResponsiveContainer>
                                            <PieChart>
                                                <Pie
                                                    data={chartData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {chartData.map(
                                                        (entry, index) => (
                                                            <Cell
                                                                key={`cell-${index}`}
                                                                fill={
                                                                    COLORS[
                                                                        index %
                                                                            COLORS.length
                                                                    ]
                                                                }
                                                            />
                                                        ),
                                                    )}
                                                </Pie>
                                                <Tooltip
                                                    formatter={(
                                                        value:
                                                            | number
                                                            | undefined,
                                                    ) => [
                                                        value !== undefined
                                                            ? formatMoney(value)
                                                            : "$0",
                                                        "Amount",
                                                    ]}
                                                    contentStyle={{
                                                        backgroundColor:
                                                            "white",
                                                        borderRadius: "8px",
                                                        border: "none",
                                                        boxShadow:
                                                            "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                                    }}
                                                />
                                                <Legend />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="bg-brand/5 rounded-xl p-6 border border-brand/10">
                                    <h3 className="text-sm font-bold text-brand uppercase mb-4">
                                        Tax Summary (Annual)
                                    </h3>
                                    <div className="space-y-4 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-cq-text-muted">
                                                Federal Tax:
                                            </span>
                                            <span className="font-bold text-cq-text">
                                                {formatMoney(
                                                    result.federalTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-cq-text-muted">
                                                FICA (SS + Medicare):
                                            </span>
                                            <span className="font-bold text-cq-text">
                                                {formatMoney(
                                                    result.ficaTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-cq-text-muted">
                                                State Tax:
                                            </span>
                                            <span className="font-bold text-cq-text">
                                                {formatMoney(
                                                    result.stateTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="border-t border-brand/10 pt-2 flex justify-between font-bold">
                                            <span className="text-cq-text">
                                                Total Tax:
                                            </span>
                                            <span className="text-red-700">
                                                {formatMoney(
                                                    result.totalTax.annual,
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end print:hidden">
                                <PrintButton />
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-cq-text-muted p-10 bg-slate-50 rounded-xl border border-dashed border-cq-border">
                            <Banknote className="w-12 h-12 mb-4 opacity-20" />
                            <p>Enter salary details to see your paycheck.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SummaryCard({
    label,
    value,
    subtext,
    highlight,
    color,
}: {
    label: string;
    value: string;
    subtext?: string;
    highlight?: boolean;
    color?: string;
}) {
    return (
        <div className={highlight ? "cq-tool-result" : "cq-tool-tile"}>
            <h3 className="text-xs font-bold text-cq-text-muted uppercase mb-2">
                {label}
            </h3>
            <div
                className={`text-3xl font-extrabold ${color || (highlight ? "text-brand" : "text-cq-text")}`}
            >
                {value}
            </div>
            {subtext && (
                <div className="text-xs font-medium text-cq-text-muted mt-1">
                    {subtext}
                </div>
            )}
        </div>
    );
}

function TableRow({
    label,
    gross,
    tax,
    net,
}: {
    label: string;
    gross: number;
    tax: number;
    net: number;
}) {
    const format = (val: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(val);

    return (
        <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-3 text-cq-text font-medium">
                {label}
            </td>
            <td className="px-6 py-3 text-right text-cq-text-muted">
                {format(gross)}
            </td>
            <td className="px-6 py-3 text-right text-red-700 font-medium">
                {format(tax)}
            </td>
            <td className="px-6 py-3 text-right text-emerald-600 font-bold">
                {format(net)}
            </td>
        </tr>
    );
}
