"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    calculateCompoundInterest,
    CompoundInterestInput,
    YearlyBreakdown,
} from "@workspace/financial-engines";
import { ArrowLeft, Download, FileText, TrendingUp, X } from "@/components/content-icons";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);
};

export function CompoundInterestCalculator() {
    const [initialDeposit, setInitialDeposit] = useState(5000);
    const [monthlyContribution, setMonthlyContribution] = useState(500);
    const [interestRate, setInterestRate] = useState(7);
    const [years, setYears] = useState(10);

    const initialDepositId = useId();
    const monthlyContribId = useId();
    const interestRateId = useId();
    const yearsId = useId();

    const [isFullTableOpen, setIsFullTableOpen] = useState(false);

    const input: CompoundInterestInput = useMemo(
        () => ({
            initialDeposit,
            monthlyContribution,
            interestRate,
            years,
            compoundingFrequency: "monthly",
        }),
        [initialDeposit, monthlyContribution, interestRate, years],
    );

    const result = useMemo(() => calculateCompoundInterest(input), [input]);

    const handleExportCSV = () => {
        const headers = [
            "Year",
            "Total Contributions",
            "Interest Earned",
            "Total Balance",
        ];

        exportToCSV(
            "compound-interest.csv",
            headers,
            result.yearlyBreakdown,
            (row: YearlyBreakdown) => [
                row.year,
                row.totalPrincipal,
                row.totalInterest,
                row.totalAmount,
            ],
        );
    };

    const handleDownloadPDF = () => {
        const headers = [
            "Year",
            "Total Invested",
            "Interest Earned",
            "Balance",
        ];

        const summary = [
            { label: "Initial Deposit", value: formatCurrency(initialDeposit) },
            {
                label: "Monthly Contribution",
                value: formatCurrency(monthlyContribution),
            },
            { label: "Interest Rate", value: `${interestRate}%` },
            { label: "Years to Grow", value: `${years} Years` },
            {
                label: "Final Balance",
                value: formatCurrency(result.totalAmount),
            },
        ];

        exportToPDF(
            "compound-interest-report.pdf",
            "Compound Interest Growth",
            headers,
            result.yearlyBreakdown,
            (row: YearlyBreakdown) => [
                row.year.toString(),
                formatCurrency(row.totalPrincipal),
                formatCurrency(row.totalInterest),
                formatCurrency(row.totalAmount),
            ],
            summary,
        );
    };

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
                        <TrendingUp className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Compound Interest Calculator with Monthly Contributions
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    See how your money can grow over time. The power of compound
                    interest means your interest earns interest.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                        {/* Initial Deposit */}
                        <div className="space-y-3">
                            <label
                                htmlFor={initialDepositId}
                                className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                            >
                                Initial Deposit
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-brand font-extrabold text-sm">
                                    $
                                </span>
                                <input
                                    id={initialDepositId}
                                    type="number"
                                    value={initialDeposit}
                                    onChange={(e) =>
                                        setInitialDeposit(
                                            Number(e.target.value),
                                        )
                                    }
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-brand rounded transition-colors outline-none"
                                />
                            </div>
                            <input
                                type="range"
                                aria-label="Initial Deposit Slider"
                                min="0"
                                max="100000"
                                step="500"
                                value={initialDeposit}
                                onChange={(e) =>
                                    setInitialDeposit(Number(e.target.value))
                                }
                                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Monthly Contribution */}
                        <div className="space-y-3">
                            <label
                                htmlFor={monthlyContribId}
                                className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                            >
                                Monthly Contribution
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-brand font-extrabold text-sm">
                                    $
                                </span>
                                <input
                                    id={monthlyContribId}
                                    type="number"
                                    value={monthlyContribution}
                                    onChange={(e) =>
                                        setMonthlyContribution(
                                            Number(e.target.value),
                                        )
                                    }
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-brand rounded transition-colors outline-none"
                                />
                            </div>
                            <input
                                type="range"
                                aria-label="Monthly Contribution Slider"
                                min="0"
                                max="5000"
                                step="50"
                                value={monthlyContribution}
                                onChange={(e) =>
                                    setMonthlyContribution(
                                        Number(e.target.value),
                                    )
                                }
                                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Interest Rate & Years */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor={interestRateId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Interest Rate
                                </label>
                                <div className="relative">
                                    <input
                                        id={interestRateId}
                                        type="number"
                                        step="0.1"
                                        value={interestRate}
                                        onChange={(e) =>
                                            setInterestRate(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full pr-8 pl-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                    <span className="absolute right-3 top-2.5 text-slate-400 font-bold">
                                        %
                                    </span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={yearsId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Years to Grow
                                </label>
                                <div className="relative">
                                    <input
                                        id={yearsId}
                                        type="number"
                                        value={years}
                                        onChange={(e) =>
                                            setYears(Number(e.target.value))
                                        }
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button
                                onClick={() => {
                                    setInitialDeposit(0);
                                    setMonthlyContribution(0);
                                    setInterestRate(0);
                                    setYears(0);
                                }}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline"
                            >
                                Clear Inputs
                            </button>
                        </div>
                    </div>

                    {/* Summary Card */}
                    <div className="bg-brand text-white rounded-xl p-6 shadow-lg shadow-brand/20">
                        <h3 className="text-brand-100 font-medium mb-1">
                            Future Value
                        </h3>
                        <div className="text-4xl font-extrabold mb-6">
                            {formatCurrency(result.totalAmount)}
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                            <div>
                                <div className="text-sm text-brand-100 opacity-80">
                                    Total Invested
                                </div>
                                <div className="text-lg font-bold">
                                    {formatCurrency(result.totalPrincipal)}
                                </div>
                            </div>
                            <div>
                                <div className="text-sm text-brand-100 opacity-80">
                                    Interest Earned
                                </div>
                                <div className="text-lg font-bold">
                                    {formatCurrency(result.totalInterest)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Chart */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 h-[400px]">
                        <ResponsiveContainer>
                            <AreaChart
                                data={result.yearlyBreakdown}
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="colorTotal"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="#137fec"
                                            stopOpacity={0.8}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="#137fec"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                    <linearGradient
                                        id="colorPrincipal"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="#10b981"
                                            stopOpacity={0.8}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="#10b981"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="year"
                                    tickFormatter={(yr) => `Year ${yr}`}
                                    stroke="#94a3b8"
                                    tick={{ fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    tickFormatter={(val) => `$${val / 1000}k`}
                                    stroke="#94a3b8"
                                    tick={{ fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#e2e8f0"
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: "8px",
                                        border: "none",
                                        boxShadow:
                                            "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                                    }}
                                    formatter={(val: number | undefined) =>
                                        val !== undefined
                                            ? formatCurrency(val)
                                            : ""
                                    }
                                    labelFormatter={(label) => `Year ${label}`}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="totalAmount"
                                    name="Total Balance"
                                    stroke="#137fec"
                                    fillOpacity={1}
                                    fill="url(#colorTotal)"
                                    strokeWidth={3}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="totalPrincipal"
                                    name="Principal"
                                    stroke="#10b981"
                                    fillOpacity={0.3}
                                    fill="url(#colorPrincipal)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Breakdown Table Snippet */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-white">
                                Growth Schedule
                            </h3>
                            <button
                                onClick={() => setIsFullTableOpen(true)}
                                className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                                View Full Table
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="px-6 py-3">Year</th>
                                        <th className="px-6 py-3 text-right">
                                            Total Invested
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Total Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {result.yearlyBreakdown
                                        .filter(
                                            (r) =>
                                                r.year <= 5 ||
                                                r.year % 5 === 0 ||
                                                r.year === periodLimit(years),
                                        )
                                        .slice(0, 8)
                                        .map((row) => (
                                            <tr key={row.year}>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                    Year {row.year}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        row.totalPrincipal,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        row.totalInterest,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-900 dark:text-white font-bold">
                                                    {formatCurrency(
                                                        row.totalAmount,
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 print:hidden">
                        <button
                            onClick={handleDownloadPDF}
                            className="flex-1 flex items-center justify-center gap-2 bg-brand text-white py-3 px-4 rounded-lg font-bold hover:bg-brand/90 transition-all shadow-lg shadow-brand/20 cursor-pointer"
                        >
                            <Download className="w-5 h-5" />
                            Download Report
                        </button>
                        <button
                            onClick={handleExportCSV}
                            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-3 px-4 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        >
                            <FileText className="w-5 h-5" />
                            Export CSV
                        </button>
                        <PrintButton text="Print" className="flex-1" />
                    </div>
                </div>
            </div>

            {/* Full Table Modal */}
            {isFullTableOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 print:hidden">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                Growth Schedule
                            </h2>
                            <button
                                onClick={() => setIsFullTableOpen(false)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            >
                                <X className="w-6 h-6 text-slate-500" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-auto p-6">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-3 bg-slate-50 dark:bg-slate-800">
                                            Year
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Total Invested
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Interest Earned
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Total Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {result.yearlyBreakdown.map((row) => (
                                        <tr
                                            key={row.year}
                                            className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                        >
                                            <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                Year {row.year}
                                            </td>
                                            <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                {formatCurrency(
                                                    row.totalPrincipal,
                                                )}
                                            </td>
                                            <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                {formatCurrency(
                                                    row.totalInterest,
                                                )}
                                            </td>
                                            <td className="px-6 py-3 text-right text-slate-900 dark:text-white font-bold">
                                                {formatCurrency(
                                                    row.totalAmount,
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Helper to keep TS happy if needed, though simple logic inline is fine.
const periodLimit = (y: number) => y;
