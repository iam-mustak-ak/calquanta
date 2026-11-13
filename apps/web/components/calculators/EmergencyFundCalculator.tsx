"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateEmergencyFund,
    EmergencyFundInput,
    EmergencyFundResult,
} from "@workspace/financial-engines";
import { ArrowLeft, Ban, CheckCircle, ShieldAlert } from "@/components/content-icons";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);
};

function ExpenseInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: number;
    onChange: (val: number) => void;
}) {
    const id = useId();
    return (
        <div className="space-y-2">
            <label
                htmlFor={id}
                className="text-xs font-bold text-slate-500 capitalize"
            >
                {label}
            </label>
            <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">
                    $
                </span>
                <input
                    id={id}
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                />
            </div>
        </div>
    );
}

export function EmergencyFundCalculator() {
    // Inputs
    const [monthlyExpenses, setMonthlyExpenses] = useState({
        rentOrMortgage: 1500,
        utilities: 200,
        food: 500,
        transportation: 300,
        insurance: 150,
        debtPayments: 200,
        otherExpenses: 100,
    });
    const [targetMonths, setTargetMonths] = useState(6);
    const [currentSavings, setCurrentSavings] = useState(5000);

    const targetMonthsId = useId();
    const currentSavingsId = useId();

    const input: EmergencyFundInput = useMemo(
        () => ({
            ...monthlyExpenses,
            targetMonths,
            currentSavings,
        }),
        [monthlyExpenses, targetMonths, currentSavings],
    );

    const result: EmergencyFundResult = useMemo(
        () => calculateEmergencyFund(input),
        [input],
    );

    const handleExpenseChange = (
        field: keyof typeof monthlyExpenses,
        value: number,
    ) => {
        setMonthlyExpenses((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleClear = () => {
        setMonthlyExpenses({
            rentOrMortgage: 0,
            utilities: 0,
            food: 0,
            transportation: 0,
            insurance: 0,
            debtPayments: 0,
            otherExpenses: 0,
        });
        setTargetMonths(6);
        setCurrentSavings(0);
    };

    const chartData = [
        { name: "Current Savings", value: currentSavings, color: "#10b981" },
        { name: "Shortfall", value: result.shortfall, color: "#ef4444" },
    ];

    // If fully funded, we just show 100% green
    if (result.isGoalMet && result.shortfall === 0 && chartData[1]) {
        chartData[1].value = 0;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <ShieldAlert className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Emergency Fund Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Determine exactly how much you need to save to cover 3-6
                    months of expenses in case of unexpected events.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                            Monthly Expenses
                        </h2>

                        {Object.entries(monthlyExpenses).map(([key, val]) => (
                            <ExpenseInput
                                key={key}
                                label={key.replace(/([A-Z])/g, " $1").trim()}
                                value={val}
                                onChange={(newVal) =>
                                    handleExpenseChange(
                                        key as keyof typeof monthlyExpenses,
                                        newVal,
                                    )
                                }
                            />
                        ))}

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                Goals & Savings
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={targetMonthsId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Target Months
                                    </label>
                                    <select
                                        id={targetMonthsId}
                                        value={targetMonths}
                                        onChange={(e) =>
                                            setTargetMonths(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    >
                                        <option value="1">1 Month</option>
                                        <option value="3">3 Months</option>
                                        <option value="6">6 Months</option>
                                        <option value="9">9 Months</option>
                                        <option value="12">12 Months</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label
                                        htmlFor={currentSavingsId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Current Savings
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">
                                            $
                                        </span>
                                        <input
                                            id={currentSavingsId}
                                            type="number"
                                            value={currentSavings}
                                            onChange={(e) =>
                                                setCurrentSavings(
                                                    numberInput(e.target.value),
                                                )
                                            }
                                            className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button
                                onClick={handleClear}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline flex items-center gap-1"
                            >
                                <Ban className="w-3 h-3" /> Clear Inputs
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-7 space-y-8">
                    {/* Hero Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-brand text-white rounded-xl p-6 shadow-lg shadow-brand/20 relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="text-brand-100 text-sm font-medium mb-1">
                                    Target Fund Amount ({targetMonths} Months)
                                </div>
                                <div className="text-4xl font-extrabold mb-4">
                                    {formatCurrency(result.targetFundAmount)}
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-400/30">
                                    <div>
                                        <div className="text-xs text-brand-100 opacity-80 uppercase">
                                            Monthly Burn
                                        </div>
                                        <div className="text-lg font-bold">
                                            {formatCurrency(
                                                result.totalMonthlyExpenses,
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-brand-100 opacity-80 uppercase">
                                            You Have Saved
                                        </div>
                                        <div className="text-lg font-bold">
                                            {result.percentageSaved.toFixed(0)}%
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div
                            className={`rounded-xl p-6 border ${result.isGoalMet ? "bg-emerald-50 border-emerald-200" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-brand/10"} shadow-sm flex flex-col justify-center`}
                        >
                            {result.isGoalMet ? (
                                <div className="text-center space-y-4">
                                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-emerald-800">
                                            Goal Achieved!
                                        </h3>
                                        <p className="text-emerald-700">
                                            You have enough savings to cover{" "}
                                            {result.monthsCovered.toFixed(1)}{" "}
                                            months of expenses.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-sm text-slate-500 uppercase font-bold mb-1">
                                            Savings Shortfall
                                        </div>
                                        <div className="text-3xl font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(result.shortfall)}
                                        </div>
                                    </div>
                                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-4 overflow-hidden">
                                        <div
                                            className="bg-brand h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${result.percentageSaved}%`,
                                            }}
                                        ></div>
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        You have covered{" "}
                                        <strong>
                                            {result.monthsCovered.toFixed(1)}
                                        </strong>{" "}
                                        out of {targetMonths} months.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 flex flex-col items-center">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider w-full text-left">
                            Progress Visualization
                        </h3>
                        <div className="w-full h-[300px] max-w-[400px]">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={100}
                                        paddingAngle={2}
                                        dataKey="value"
                                        startAngle={180}
                                        endAngle={0}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value?: number) =>
                                            value !== undefined
                                                ? formatCurrency(value)
                                                : ""
                                        }
                                        contentStyle={{
                                            borderRadius: "8px",
                                            border: "none",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-[-150px] mb-[60px] text-center">
                            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                {result.percentageSaved.toFixed(0)}%
                            </div>
                            <div className="text-xs text-slate-500 uppercase font-bold">
                                Funded
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end print:hidden">
                        <PrintButton />
                    </div>
                </div>
            </div>
        </div>
    );
}

const numberInput = (value: string) => {
    if (value === "") return 0;
    return parseFloat(value);
};
