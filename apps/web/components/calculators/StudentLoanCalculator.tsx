"use client";

import { InputField } from "@/components/calculators/FinanceCalculator";
import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateStudentLoan,
    StudentLoanInput,
    StudentLoanResult,
} from "@workspace/financial-engines";
import { format } from "date-fns";
import { ArrowLeft, BookOpen, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

const COLORS = ["#10b981", "#ef4444"]; // Emerald (Principal), Red (Interest)

export function StudentLoanCalculator() {
    const [loanAmount, setLoanAmount] = useState<string>("30000");
    const [interestRate, setInterestRate] = useState<string>("5.5");
    const [loanTerm, setLoanTerm] = useState<string>("10"); // Years
    const [extraPayment, setExtraPayment] = useState<string>("0");

    const [result, setResult] = useState<StudentLoanResult | null>(null);

    useEffect(() => {
        calculate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loanAmount, interestRate, loanTerm, extraPayment]);

    const calculate = () => {
        const amount = parseFloat(loanAmount);
        const rate = parseFloat(interestRate);
        const term = parseFloat(loanTerm);
        const extra = parseFloat(extraPayment) || 0;

        if (
            !isNaN(amount) &&
            amount > 0 &&
            !isNaN(rate) &&
            rate >= 0 &&
            !isNaN(term) &&
            term > 0
        ) {
            const input: StudentLoanInput = {
                loanAmount: amount,
                interestRate: rate,
                loanTermYears: term,
                extraPayment: extra,
            };

            const res = calculateStudentLoan(input);
            setResult(res);
        } else {
            setResult(null);
        }
    };

    const handleClear = () => {
        setLoanAmount("30000");
        setInterestRate("5.5");
        setLoanTerm("10");
        setExtraPayment("0");
    };

    const formatMoney = (val: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(val);

    const chartData = result
        ? [
              { name: "Principal", value: parseFloat(loanAmount) },
              { name: "Total Interest", value: result.totalInterest },
          ]
        : [];

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <BookOpen className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Student Loan Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Calculate your monthly student loan payments and see how
                    much interest you will pay over the life of the loan. Add
                    extra payments to see how much faster you can be debt-free.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 h-fit">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Loan Details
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
                        <InputField
                            label="Loan Amount ($)"
                            value={loanAmount}
                            onChange={setLoanAmount}
                            placeholder="e.g. 30000"
                        />
                        <InputField
                            label="Interest Rate (%)"
                            value={interestRate}
                            onChange={setInterestRate}
                            placeholder="e.g. 5.5"
                        />
                        <InputField
                            label="Loan Term (Years)"
                            value={loanTerm}
                            onChange={setLoanTerm}
                            placeholder="e.g. 10"
                        />

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                            <InputField
                                label="Extra Monthly Payment ($)"
                                value={extraPayment}
                                onChange={setExtraPayment}
                                placeholder="Optional"
                                hint="Pay off your loan faster!"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-2 space-y-6">
                    {result ? (
                        <>
                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <SummaryCard
                                    label="Monthly Payment"
                                    value={formatMoney(
                                        result.actualMonthlyPayment,
                                    )}
                                    subtext={
                                        parseFloat(extraPayment) > 0
                                            ? `Includes ${formatMoney(
                                                  parseFloat(extraPayment),
                                              )} extra`
                                            : undefined
                                    }
                                    highlight
                                />
                                <SummaryCard
                                    label="Total Interest"
                                    value={formatMoney(result.totalInterest)}
                                    color="text-red-500"
                                />
                                <SummaryCard
                                    label="Payoff Date"
                                    value={format(
                                        result.payoffDate,
                                        "MMM yyyy",
                                    )}
                                    subtext={
                                        result.monthsSaved > 0
                                            ? `${Math.floor(
                                                  result.monthsSaved / 12,
                                              )}y ${
                                                  result.monthsSaved % 12
                                              }m sooner`
                                            : undefined
                                    }
                                />
                            </div>

                            {/* Charts & Breakdown */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 flex flex-col justify-center items-center">
                                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 w-full text-left">
                                        Principal vs Interest
                                    </h3>
                                    <div className="h-64 w-full">
                                        <ResponsiveContainer
                                            width="100%"
                                            height="100%"
                                        >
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
                                                            : "",
                                                        "Value",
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
                                        Loan Summary
                                    </h3>
                                    <div className="space-y-4 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Total Calculation Cost:
                                            </span>
                                            <span className="font-bold text-slate-900 dark:text-white">
                                                {formatMoney(result.totalPaid)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Original Payoff:
                                            </span>
                                            <span className="font-bold text-slate-900 dark:text-white">
                                                {format(
                                                    result.originalPayoffDate,
                                                    "MMM yyyy",
                                                )}
                                            </span>
                                        </div>
                                        {parseFloat(extraPayment) > 0 && (
                                            <div className="mt-4 pt-4 border-t border-brand/10">
                                                <div className="flex justify-between text-brand">
                                                    <span className="font-bold">
                                                        Interest Saved:
                                                    </span>
                                                    <span className="font-extrabold">
                                                        {formatMoney(
                                                            result.interestSaved,
                                                        )}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between text-brand mt-1">
                                                    <span className="font-bold">
                                                        Time Saved:
                                                    </span>
                                                    <span className="font-extrabold">
                                                        {result.monthsSaved}{" "}
                                                        months
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end print:hidden">
                                <PrintButton />
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 p-10 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                            <BookOpen className="w-12 h-12 mb-4 opacity-20" />
                            <p>Enter loan details to see your payment plan.</p>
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
                className={`text-2xl font-extrabold ${color || (highlight ? "text-brand" : "text-slate-900 dark:text-white")}`}
            >
                {value}
            </div>
            {subtext && (
                <div className="text-xs font-medium text-emerald-500 mt-1">
                    {subtext}
                </div>
            )}
        </div>
    );
}
