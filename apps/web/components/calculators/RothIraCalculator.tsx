"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import { calculateRothIra, YearlyData } from "@workspace/financial-engines";
import {
    BarChart3,
    Calendar,
    ChevronDown,
    ChevronUp,
    DollarSign,
    Download,
    FileText,
    LineChart as LineChartIcon,
    PieChart,
    PiggyBank,
    RotateCcw,
    ShieldCheck,
    TrendingUp,
    Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export function RothIraCalculator() {
    // Basic Inputs
    const [currentAge, setCurrentAge] = useState<string>("30");
    const [retirementAge, setRetirementAge] = useState<string>("65");
    const [startingBalance, setStartingBalance] = useState<string>("5000");
    const [annualContribution, setAnnualContribution] =
        useState<string>("7500");
    const [expectedReturn, setExpectedReturn] = useState<string>("7");
    const [marginalTaxRate, setMarginalTaxRate] = useState<string>("22");

    const [showTable, setShowTable] = useState(false);

    const result = useMemo(() => {
        const cAge = parseInt(currentAge);
        const rAge = parseInt(retirementAge);
        const sBal = parseFloat(startingBalance);
        const aCont = parseFloat(annualContribution);
        const eRet = parseFloat(expectedReturn);
        const mTax = parseFloat(marginalTaxRate);

        if (
            isNaN(cAge) ||
            isNaN(rAge) ||
            isNaN(sBal) ||
            isNaN(aCont) ||
            isNaN(eRet) ||
            isNaN(mTax)
        )
            return null;
        if (cAge >= rAge) return null;

        return calculateRothIra({
            currentAge: cAge,
            retirementAge: rAge,
            startingBalance: sBal,
            annualContribution: aCont,
            expectedReturn: eRet,
            marginalTaxRate: mTax,
        });
    }, [
        currentAge,
        retirementAge,
        startingBalance,
        annualContribution,
        expectedReturn,
        marginalTaxRate,
    ]);

    const handleReset = () => {
        setCurrentAge("30");
        setRetirementAge("65");
        setStartingBalance("5000");
        setAnnualContribution("7500");
        setExpectedReturn("7");
        setMarginalTaxRate("22");
    };

    const handleExportCSV = () => {
        if (!result) return;
        const headers = [
            "Age",
            "Year",
            "Contribution ($)",
            "Interest ($)",
            "Balance ($)",
        ];
        exportToCSV(
            "roth-ira-projection.csv",
            headers,
            result.yearlyBreakdown,
            (row: YearlyData) => [
                row.age,
                row.year,
                row.contribution,
                row.interest,
                row.balance,
            ],
        );
    };

    const handleDownloadPDF = () => {
        if (!result) return;
        const headers = ["Age", "Year", "Contribution", "Interest", "Balance"];
        const summary = [
            { label: "Current Age", value: currentAge },
            { label: "Retirement Age", value: retirementAge },
            {
                label: "Starting Balance",
                value: `$${parseFloat(startingBalance).toLocaleString()}`,
            },
            {
                label: "Annual Contribution",
                value: `$${parseFloat(annualContribution).toLocaleString()}`,
            },
            { label: "Expected Return", value: `${expectedReturn}%` },
            {
                label: "Estimated Tax Savings",
                value: `$${result.taxSavings.toLocaleString()}`,
            },
            {
                label: "Total Balance at Retirement",
                value: `$${result.totalBalance.toLocaleString()}`,
            },
        ];

        exportToPDF(
            "roth-ira-projection.pdf",
            "Roth IRA Retirement Projection",
            headers,
            result.yearlyBreakdown,
            (row: YearlyData) => [
                row.age,
                row.year,
                `$${row.contribution.toLocaleString()}`,
                `$${row.interest.toLocaleString()}`,
                `$${row.balance.toLocaleString()}`,
            ],
            summary,
        );
    };

    return (
        <div className="cq-tool">
            <ToolHeader
                title="Roth IRA Growth Calculator"
                intro="Project your retirement wealth and visualize the power of tax-free compounding growth with a Roth IRA."
                actions={<button type="button" onClick={handleReset} className="cq-tool-action"><RotateCcw className="w-4 h-4" /> Reset</button>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Inputs */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="cq-tool-panel">
                        <h2 className="text-sm font-black text-cq-text-muted uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                            <Wallet className="w-4 h-4 text-brand" />
                            Account Details
                        </h2>

                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="roth-ira-current-age" className="text-xs font-bold text-cq-text-muted ml-1">
                                        Current Age
                                    </label>
                                    <input
 id="roth-ira-current-age"
                                        type="number"
                                        value={currentAge}
                                        onChange={(e) =>
                                            setCurrentAge(e.target.value)
                                        }
                                        className="cq-tool-input border-2"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="roth-ira-retirement-age" className="text-xs font-bold text-cq-text-muted ml-1">
                                        Retirement Age
                                    </label>
                                    <input
 id="roth-ira-retirement-age"
                                        type="number"
                                        value={retirementAge}
                                        onChange={(e) =>
                                            setRetirementAge(e.target.value)
                                        }
                                        className="cq-tool-input border-2"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="roth-ira-starting-balance" className="text-xs font-bold text-cq-text-muted ml-1">
                                    Starting Balance
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cq-text-muted font-bold">
                                        $
                                    </span>
                                    <input
 id="roth-ira-starting-balance"
                                        type="number"
                                        value={startingBalance}
                                        onChange={(e) =>
                                            setStartingBalance(e.target.value)
                                        }
                                        className="cq-tool-input border-2 pl-8 pr-4"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label htmlFor="roth-ira-annual-contribution" className="text-xs font-bold text-cq-text-muted ml-1">
                                        Annual Contribution
                                    </label>
                                    <span className="text-[10px] text-brand font-black bg-brand/10 px-2 py-0.5 rounded-full uppercase">
                                        Max $7k-$8k
                                    </span>
                                </div>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cq-text-muted font-bold">
                                        $
                                    </span>
                                    <input
 id="roth-ira-annual-contribution"
                                        type="number"
                                        value={annualContribution}
                                        onChange={(e) =>
                                            setAnnualContribution(
                                                e.target.value,
                                            )
                                        }
                                        className="cq-tool-input border-2 pl-8 pr-4"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="roth-ira-expected-annual-return" className="text-xs font-bold text-cq-text-muted ml-1">
                                    Expected Annual Return (%)
                                </label>
                                <input
 id="roth-ira-expected-annual-return"
                                    type="number"
                                    value={expectedReturn}
                                    onChange={(e) =>
                                        setExpectedReturn(e.target.value)
                                    }
                                    className="cq-tool-input border-2"
                                    step="0.1"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="roth-ira-tax-rate-at-retirement" className="text-xs font-bold text-cq-text-muted ml-1">
                                    Tax Rate at Retirement (%)
                                </label>
                                <input
 id="roth-ira-tax-rate-at-retirement"
                                    type="number"
                                    value={marginalTaxRate}
                                    onChange={(e) =>
                                        setMarginalTaxRate(e.target.value)
                                    }
                                    className="cq-tool-input border-2"
                                />
                                <p className="text-[10px] text-cq-text-muted italic mt-1">
                                    Used to calculate potential tax savings.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="cq-tool-result relative overflow-hidden group">
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-cq-bg p-3 rounded-cq-lg">
                                <ShieldCheck className="w-5 h-5 text-brand" />
                            </div>
                            <div>
                                <h2 className="font-bold text-sm mb-1 uppercase tracking-wider">
                                    The Roth Advantage
                                </h2>
                                <p className="text-cq-text-muted text-xs leading-relaxed">
                                    Unlike a Traditional IRA, contributions to a
                                    Roth IRA are made with after-tax dollars,
                                    meaning your withdrawals in retirement are{" "}
                                    <strong className="text-cq-navy italic">
                                        100% tax-free
                                    </strong>
                                    .
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="lg:col-span-8 space-y-6">
                    {result ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Summary Cards */}
                            <div className="grid sm:grid-cols-3 gap-4">
                                <div className="cq-tool-result">
                                    <p className="text-[10px] font-black text-cq-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                                        <TrendingUp className="w-3 h-3 text-brand" />{" "}
                                        Final Balance
                                    </p>
                                    <div className="break-words text-2xl font-black text-cq-text tabular-nums 2xl:text-3xl">
                                        ${result.totalBalance.toLocaleString()}
                                    </div>
                                </div>
                                <div className="cq-tool-tile">
                                    <p className="text-[10px] font-black text-cq-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                                        <PiggyBank className="w-3 h-3 text-emerald-700" />{" "}
                                        Total Contributed
                                    </p>
                                    <div className="break-words text-2xl font-black text-cq-text tabular-nums 2xl:text-3xl">
                                        $
                                        {result.totalContributions.toLocaleString()}
                                    </div>
                                </div>
                                <div className="cq-tool-tile">
                                    <p className="text-[10px] font-black text-cq-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                                        <BarChart3 className="w-3 h-3 text-brand" />{" "}
                                        Interest Earned
                                    </p>
                                    <div className="break-words text-2xl font-black text-cq-text tabular-nums 2xl:text-3xl">
                                        ${result.totalInterest.toLocaleString()}
                                    </div>
                                </div>
                            </div>

                            {/* Chart Area */}
                            <div className="cq-tool-panel">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                    <div>
                                        <h2 className="text-lg font-black text-cq-text flex items-center gap-2">
                                            <LineChartIcon className="w-5 h-5 text-brand" />
                                            Balance Projection
                                        </h2>
                                        <p className="text-xs text-cq-text-muted font-bold uppercase tracking-wider mt-1">
                                            Growth over {retirementAge} years
                                        </p>
                                    </div>
                                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-cq-lg px-6 py-3 flex items-center gap-3">
                                        <DollarSign className="w-5 h-5 text-emerald-700" />
                                        <div>
                                            <p className="text-[10px] text-emerald-600 font-black uppercase leading-tight">
                                                Est. Tax Savings
                                            </p>
                                            <p className="text-xl font-black text-emerald-600 tabular-nums">
                                                $
                                                {result.taxSavings.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-[350px] w-full">
                                    <ResponsiveContainer
                                        width="100%"
                                        height="100%"
                                    >
                                        <AreaChart
                                            data={result.yearlyBreakdown}
                                        >
                                            <defs>
                                                <linearGradient
                                                    id="colorBalance"
                                                    x1="0"
                                                    y1="0"
                                                    x2="0"
                                                    y2="1"
                                                >
                                                    <stop
                                                        offset="5%"
                                                        stopColor="#3b82f6"
                                                        stopOpacity={0.1}
                                                    />
                                                    <stop
                                                        offset="95%"
                                                        stopColor="#3b82f6"
                                                        stopOpacity={0}
                                                    />
                                                </linearGradient>
                                                <linearGradient
                                                    id="colorContrib"
                                                    x1="0"
                                                    y1="0"
                                                    x2="0"
                                                    y2="1"
                                                >
                                                    <stop
                                                        offset="5%"
                                                        stopColor="#10b981"
                                                        stopOpacity={0.1}
                                                    />
                                                    <stop
                                                        offset="95%"
                                                        stopColor="#10b981"
                                                        stopOpacity={0}
                                                    />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                vertical={false}
                                                stroke="#f1f5f9"
                                            />
                                            <XAxis
                                                dataKey="age"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{
                                                    fill: "#94a3b8",
                                                    fontSize: 12,
                                                    fontWeight: "bold",
                                                }}
                                                label={{
                                                    value: "Age",
                                                    position: "insideBottom",
                                                    offset: -5,
                                                    fill: "#94a3b8",
                                                    fontSize: 10,
                                                    fontWeight: "black",
                                                }}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{
                                                    fill: "#94a3b8",
                                                    fontSize: 12,
                                                    fontWeight: "bold",
                                                }}
                                                tickFormatter={(val) =>
                                                    `$${val > 999 ? (val / 1000).toFixed(0) + "k" : val}`
                                                }
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "#fff",
                                                    borderRadius: "16px",
                                                    border: "none",
                                                    boxShadow:
                                                        "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                                                }}
                                                formatter={(
                                                    val: number | undefined,
                                                ) => [
                                                    val
                                                        ? `$${val.toLocaleString()}`
                                                        : "$0",
                                                    "Balance",
                                                ]}
                                                labelFormatter={(label) =>
                                                    `Age: ${label}`
                                                }
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="balance"
                                                stroke="#3b82f6"
                                                strokeWidth={4}
                                                fillOpacity={1}
                                                fill="url(#colorBalance)"
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="totalContributions"
                                                stroke="#10b981"
                                                strokeWidth={2}
                                                strokeDasharray="5 5"
                                                fillOpacity={1}
                                                fill="url(#colorContrib)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Export Actions */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 print:hidden">
                                <button
                                    onClick={handleDownloadPDF}
                                    className="cq-tool-action-primary group"
                                >
                                    <FileText className="w-5 h-5 group-hover:animate-bounce" />
                                    Download PDF
                                </button>
                                <button
                                    onClick={handleExportCSV}
                                    className="cq-tool-action justify-center group"
                                >
                                    <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                                    Export CSV
                                </button>
                                <PrintButton text="Print Results" />
                            </div>

                            {/* Table Toggle */}
                            <div className="space-y-4">
                                <button
                                    onClick={() => setShowTable(!showTable)}
                                    className="w-full flex items-center justify-between p-6 bg-slate-50 border border-slate-200 rounded-cq-lg hover:bg-slate-100 transition-all font-bold text-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <Calendar className="text-brand w-5 h-5" />
                                        Yearly Growth Table
                                    </div>
                                    {showTable ? (
                                        <ChevronUp />
                                    ) : (
                                        <ChevronDown />
                                    )}
                                </button>

                                {showTable && (
                                    <div className="cq-tool-panel p-0 sm:p-0 overflow-hidden animate-in slide-in-from-top-4 duration-300">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead>
                                                    <tr className="bg-slate-50">
                                                        <th className="py-4 px-6 text-[10px] font-black text-cq-text-muted uppercase tracking-widest">
                                                            Age
                                                        </th>
                                                        <th className="py-4 px-6 text-[10px] font-black text-cq-text-muted uppercase tracking-widest">
                                                            Year
                                                        </th>
                                                        <th className="py-4 px-6 text-[10px] font-black text-cq-text-muted uppercase tracking-widest text-right">
                                                            Contribution
                                                        </th>
                                                        <th className="py-4 px-6 text-[10px] font-black text-cq-text-muted uppercase tracking-widest text-right">
                                                            Interest
                                                        </th>
                                                        <th className="py-4 px-6 text-[10px] font-black text-cq-text-muted uppercase tracking-widest text-right">
                                                            Total Balance
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                    {result.yearlyBreakdown.map(
                                                        (row) => (
                                                            <tr
                                                                key={row.age}
                                                                className="hover:bg-slate-50 transition-colors"
                                                            >
                                                                <td className="py-4 px-6 font-bold text-cq-text">
                                                                    {row.age}
                                                                </td>
                                                                <td className="py-4 px-6 text-cq-text-muted font-mono text-sm">
                                                                    {row.year}
                                                                </td>
                                                                <td className="py-4 px-6 text-right text-emerald-700 font-bold">
                                                                    $
                                                                    {row.contribution.toLocaleString()}
                                                                </td>
                                                                <td className="py-4 px-6 text-right text-brand font-bold">
                                                                    $
                                                                    {row.interest.toLocaleString()}
                                                                </td>
                                                                <td className="py-4 px-6 text-right font-black text-cq-text">
                                                                    $
                                                                    {row.balance.toLocaleString()}
                                                                </td>
                                                            </tr>
                                                        ),
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-cq-border rounded-cq-lg opacity-50 text-center">
                            <PieChart className="w-16 h-16 text-slate-300 mb-6" />
                            <p className="text-2xl font-black text-cq-text-muted italic">
                                Adjust your inputs to visualize your retirement
                                trajectory
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
