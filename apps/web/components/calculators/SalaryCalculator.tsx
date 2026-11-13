"use client";

import { InputField } from "@/components/calculators/FinanceCalculator";
import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateAnnualSalary,
    calculateSalary,
    SalaryFrequency,
    SalaryInput,
} from "@workspace/financial-engines";
import { ArrowLeft, Banknote, RotateCcw } from "@/components/content-icons";
import Link from "next/link";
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <Banknote className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        US Take-Home Pay Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Calculate your take-home pay based on your annual salary,
                    filing status, and location. See exactly where your money
                    goes.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 h-fit">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Your Salary
                        </h2>
                        <div className="flex gap-4 print:hidden">
                            <button
                                onClick={handleClear}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline flex items-center gap-1"
                            >
                                <RotateCcw className="w-3 h-3" /> Reset
                            </button>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-4">
                            <label
                                htmlFor={amountId}
                                className="text-xs font-bold text-slate-500 uppercase block"
                            >
                                Salary Amount
                            </label>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                        $
                                    </span>
                                    <input
                                        id={amountId}
                                        type="number"
                                        value={amount}
                                        onChange={(e) =>
                                            setAmount(e.target.value)
                                        }
                                        className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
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
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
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

                        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <label
                                htmlFor={filingStatusId}
                                className="text-xs font-bold text-slate-500 uppercase"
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
                                className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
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

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-5">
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
                                    color="text-emerald-500"
                                    highlight
                                />
                                <SummaryCard
                                    label="Effective Tax Rate"
                                    value={`${result.effectiveTaxRate.toFixed(1)}%`}
                                    subtext={`Marginal Rate: ${result.marginalTaxRate.toFixed(1)}%`}
                                />
                            </div>

                            {/* Detailed Breakdown Table */}
                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                    <h3 className="font-bold text-slate-900 dark:text-white">
                                        Paycheck Breakdown
                                    </h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold">
                                            <tr>
                                                <th className="px-6 py-3">
                                                    Frequency
                                                </th>
                                                <th className="px-6 py-3 text-right">
                                                    Gross Pay
                                                </th>
                                                <th className="px-6 py-3 text-right text-red-500">
                                                    Taxes
                                                </th>
                                                <th className="px-6 py-3 text-right text-emerald-600">
                                                    Take Home
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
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
                                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 flex flex-col justify-center items-center">
                                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 w-full text-left">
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
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Federal Tax:
                                            </span>
                                            <span className="font-bold text-slate-900 dark:text-white">
                                                {formatMoney(
                                                    result.federalTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                FICA (SS + Medicare):
                                            </span>
                                            <span className="font-bold text-slate-900 dark:text-white">
                                                {formatMoney(
                                                    result.ficaTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                State Tax:
                                            </span>
                                            <span className="font-bold text-slate-900 dark:text-white">
                                                {formatMoney(
                                                    result.stateTax.annual,
                                                )}
                                            </span>
                                        </div>
                                        <div className="border-t border-brand/10 pt-2 flex justify-between font-bold">
                                            <span className="text-slate-900 dark:text-white">
                                                Total Tax:
                                            </span>
                                            <span className="text-red-500">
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
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 p-10 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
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
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-5">
            <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">
                {label}
            </h3>
            <div
                className={`text-3xl font-extrabold ${color || (highlight ? "text-brand" : "text-slate-900 dark:text-white")}`}
            >
                {value}
            </div>
            {subtext && (
                <div className="text-xs font-medium text-slate-500 mt-1">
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
        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <td className="px-6 py-3 text-slate-900 dark:text-white font-medium">
                {label}
            </td>
            <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                {format(gross)}
            </td>
            <td className="px-6 py-3 text-right text-red-500 font-medium">
                {format(tax)}
            </td>
            <td className="px-6 py-3 text-right text-emerald-600 font-bold">
                {format(net)}
            </td>
        </tr>
    );
}
