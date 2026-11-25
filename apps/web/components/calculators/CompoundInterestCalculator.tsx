"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    calculateCompoundInterest,
    CompoundInterestInput,
    YearlyBreakdown,
} from "@workspace/financial-engines";
import { Download, FileText, X } from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Compound Interest Calculator with Monthly Contributions"
                intro="See how your money can grow over time. The power of compound interest means your interest earns interest."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="cq-tool-panel space-y-6">
                        {/* Initial Deposit */}
                        <div className="space-y-3">
                            <label
                                htmlFor={initialDepositId}
                                className="text-sm font-bold text-cq-text uppercase tracking-wider"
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
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 focus:border-brand rounded transition-colors outline-none"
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
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Monthly Contribution */}
                        <div className="space-y-3">
                            <label
                                htmlFor={monthlyContribId}
                                className="text-sm font-bold text-cq-text uppercase tracking-wider"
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
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 focus:border-brand rounded transition-colors outline-none"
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
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Interest Rate & Years */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor={interestRateId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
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
                                        className="cq-tool-input pr-8 pl-3"
                                    />
                                    <span className="absolute right-3 top-2.5 text-cq-text-muted font-bold">
                                        %
                                    </span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={yearsId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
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
                                        className="cq-tool-input"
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
                                className="text-xs text-cq-text-muted hover:text-cq-text underline"
                            >
                                Clear Inputs
                            </button>
                        </div>
                    </div>

                    {/* Summary Card */}
                    <div className="cq-tool-result">
                        <h2 className="text-cq-text-muted font-medium mb-1">
                            Future Value
                        </h2>
                        <div className="text-4xl font-extrabold mb-6">
                            {formatCurrency(result.totalAmount)}
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-cq-blue/15">
                            <div>
                                <div className="text-sm text-cq-text-muted">
                                    Total Invested
                                </div>
                                <div className="text-lg font-bold">
                                    {formatCurrency(result.totalPrincipal)}
                                </div>
                            </div>
                            <div>
                                <div className="text-sm text-cq-text-muted">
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
                    <div className="cq-tool-panel h-[400px]">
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
                    <div className="cq-tool-panel overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100">
                            <h2 className="font-bold text-cq-text">
                                Growth Schedule
                            </h2>
                            <button
                                onClick={() => setIsFullTableOpen(true)}
                                className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                                View Full Table
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-cq-text-muted uppercase text-[10px] font-bold">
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
                                <tbody className="divide-y divide-slate-100">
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
                                                <td className="px-6 py-3 text-cq-text-muted font-medium">
                                                    Year {row.year}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        row.totalPrincipal,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        row.totalInterest,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text font-bold">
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
                            className="cq-tool-action-primary flex-1"
                        >
                            <Download className="w-5 h-5" />
                            Download Report
                        </button>
                        <button
                            onClick={handleExportCSV}
                            className="cq-tool-action flex-1 justify-center"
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
                    <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-cq-lg shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-cq-text">
                                Growth Schedule
                            </h2>
                            <button
                                onClick={() => setIsFullTableOpen(false)}
                                className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                            >
                                <X className="w-6 h-6 text-cq-text-muted" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-auto p-6">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-cq-text-muted uppercase text-[10px] font-bold sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-3 bg-slate-50">
                                            Year
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Total Invested
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Interest Earned
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Total Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {result.yearlyBreakdown.map((row) => (
                                        <tr
                                            key={row.year}
                                            className="hover:bg-slate-50 transition-colors"
                                        >
                                            <td className="px-6 py-3 text-cq-text-muted font-medium">
                                                Year {row.year}
                                            </td>
                                            <td className="px-6 py-3 text-right text-cq-text-muted">
                                                {formatCurrency(
                                                    row.totalPrincipal,
                                                )}
                                            </td>
                                            <td className="px-6 py-3 text-right text-cq-text-muted">
                                                {formatCurrency(
                                                    row.totalInterest,
                                                )}
                                            </td>
                                            <td className="px-6 py-3 text-right text-cq-text font-bold">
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
