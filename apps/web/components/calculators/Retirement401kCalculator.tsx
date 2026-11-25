"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    calculate401k,
    Retirement401kInput,
    Yearly401kBreakdown,
} from "@workspace/financial-engines";
import { Download, FileText } from "@/components/content-icons";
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

export function Retirement401kCalculator() {
    const [currentAge, setCurrentAge] = useState(30);
    const [retirementAge, setRetirementAge] = useState(65);
    const [lifeExpectancy, setLifeExpectancy] = useState(85);
    const [currentBalance, setCurrentBalance] = useState(25000);
    const [annualSalary, setAnnualSalary] = useState(85000);
    const [contributionPercent, setContributionPercent] = useState(10);
    const [employerMatchPercent, setEmployerMatchPercent] = useState(50);
    const [employerMatchLimit, setEmployerMatchLimit] = useState(3);
    const [salaryIncreaseRate, setSalaryIncreaseRate] = useState(2);
    const [annualReturnRate, setAnnualReturnRate] = useState(7);
    const [inflationRate, setInflationRate] = useState(3);

    const currentAgeId = useId();
    const salaryId = useId();
    const balanceId = useId();
    const contribId = useId();
    const matchPercentId = useId();
    const matchLimitId = useId();
    const retireAgeId = useId();
    const lifeExpId = useId();
    const salaryIncId = useId();
    const returnRateId = useId();
    const inflationRateId = useId();

    const input: Retirement401kInput = useMemo(
        () => ({
            currentAge,
            retirementAge,
            lifeExpectancy,
            currentBalance,
            annualSalary,
            contributionPercent,
            employerMatchPercent,
            employerMatchLimit,
            salaryIncreaseRate,
            annualReturnRate,
            inflationRate,
        }),
        [
            currentAge,
            retirementAge,
            lifeExpectancy,
            currentBalance,
            annualSalary,
            contributionPercent,
            employerMatchPercent,
            employerMatchLimit,
            salaryIncreaseRate,
            annualReturnRate,
            inflationRate,
        ],
    );

    const result = useMemo(() => calculate401k(input), [input]);

    const handleClear = () => {
        setCurrentAge(30);
        setRetirementAge(65);
        setLifeExpectancy(85);
        setCurrentBalance(0);
        setAnnualSalary(0);
        setContributionPercent(0);
        setEmployerMatchPercent(0);
        setEmployerMatchLimit(0);
        setSalaryIncreaseRate(0);
        setAnnualReturnRate(0);
        setInflationRate(0);
    };

    const handleExportCSV = () => {
        const headers = [
            "Age",
            "Balance",
            "Total Contributions",
            "Total Growth",
            "Annual Salary",
        ];

        exportToCSV(
            "401k-projection.csv",
            headers,
            result.yearlyBreakdown,
            (row: Yearly401kBreakdown) => [
                row.age,
                row.balance,
                row.totalContributions,
                row.totalInterest,
                row.salary,
            ],
        );
    };

    const handleDownloadPDF = () => {
        const headers = ["Age", "Balance", "Contribution", "Growth", "Salary"];

        const summary = [
            { label: "Current Age", value: currentAge.toString() },
            { label: "Retirement Age", value: retirementAge.toString() },
            { label: "Salary", value: formatCurrency(annualSalary) },
            {
                label: "Proj. Balance",
                value: formatCurrency(result.finalBalance),
            },
        ];

        exportToPDF(
            "401k-retirement-plan.pdf",
            "401k Retirement Projection",
            headers,
            result.yearlyBreakdown,
            (row: Yearly401kBreakdown) => [
                row.age.toString(),
                formatCurrency(row.balance),
                formatCurrency(row.totalContributions),
                formatCurrency(row.totalInterest),
                formatCurrency(row.salary),
            ],
            summary,
        );
    };

    return (
        <div className="cq-tool">
            <ToolHeader
                title="401(k) Calculator with Employer Match"
                intro="Plan for your future based on income, contribution percentage, age, salary increase, and investment return."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="cq-tool-panel space-y-6">
                        {/* Basic Info Header */}
                        <div className="bg-slate-100 px-4 py-2 rounded-lg font-bold text-cq-text text-sm uppercase">
                            Basic Info
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor={currentAgeId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Current Age
                                </label>
                                <input
                                    id={currentAgeId}
                                    type="number"
                                    value={currentAge}
                                    onChange={(e) =>
                                        setCurrentAge(Number(e.target.value))
                                    }
                                    className="cq-tool-input"
                                />
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={salaryId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Annual Salary
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2 text-cq-text-muted font-bold">
                                        $
                                    </span>
                                    <input
                                        id={salaryId}
                                        type="number"
                                        value={annualSalary}
                                        onChange={(e) =>
                                            setAnnualSalary(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="cq-tool-input pl-6 pr-3"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={balanceId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Current 401(k) Balance
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2 text-cq-text-muted font-bold">
                                        $
                                    </span>
                                    <input
                                        id={balanceId}
                                        type="number"
                                        value={currentBalance}
                                        onChange={(e) =>
                                            setCurrentBalance(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="cq-tool-input pl-6 pr-3"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={contribId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Contribution (% of Salary)
                                </label>
                                <div className="relative">
                                    <input
                                        id={contribId}
                                        type="number"
                                        value={contributionPercent}
                                        onChange={(e) =>
                                            setContributionPercent(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="cq-tool-input pr-8 pl-3"
                                    />
                                    <span className="absolute right-3 top-2 text-cq-text-muted font-bold text-xs">
                                        %
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={matchPercentId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Employer Match
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={matchPercentId}
                                            type="number"
                                            value={employerMatchPercent}
                                            onChange={(e) =>
                                                setEmployerMatchPercent(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="cq-tool-input pr-8 pl-3"
                                        />
                                        <span className="absolute right-3 top-2 text-cq-text-muted font-bold text-xs">
                                            %
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-cq-text-muted">
                                        of contrib
                                    </p>
                                </div>
                                <div className="space-y-2">
                                    <label
                                        htmlFor={matchLimitId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Match Limit
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={matchLimitId}
                                            type="number"
                                            value={employerMatchLimit}
                                            onChange={(e) =>
                                                setEmployerMatchLimit(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="cq-tool-input pr-8 pl-3"
                                        />
                                        <span className="absolute right-3 top-2 text-cq-text-muted font-bold text-xs">
                                            %
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-cq-text-muted">
                                        of salary
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Projections Header */}
                        <div className="bg-slate-100 px-4 py-2 rounded-lg font-bold text-cq-text text-sm uppercase mt-6">
                            Projections
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={retireAgeId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Retire Age
                                    </label>
                                    <input
                                        id={retireAgeId}
                                        type="number"
                                        value={retirementAge}
                                        onChange={(e) =>
                                            setRetirementAge(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="cq-tool-input"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label
                                        htmlFor={lifeExpId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Life Expectancy
                                    </label>
                                    <input
                                        id={lifeExpId}
                                        type="number"
                                        value={lifeExpectancy}
                                        onChange={(e) =>
                                            setLifeExpectancy(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="cq-tool-input"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <label
                                        htmlFor={salaryIncId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Exp. Salary Increase
                                    </label>
                                    <div className="relative w-24">
                                        <input
                                            id={salaryIncId}
                                            type="number"
                                            value={salaryIncreaseRate}
                                            onChange={(e) =>
                                                setSalaryIncreaseRate(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="cq-tool-input pr-8 pl-2 text-right"
                                        />
                                        <span className="absolute right-2 top-1 text-cq-text-muted font-bold text-xs">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <label
                                        htmlFor={returnRateId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Exp. Annual Return
                                    </label>
                                    <div className="relative w-24">
                                        <input
                                            id={returnRateId}
                                            type="number"
                                            value={annualReturnRate}
                                            onChange={(e) =>
                                                setAnnualReturnRate(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="cq-tool-input pr-8 pl-2 text-right"
                                        />
                                        <span className="absolute right-2 top-1 text-cq-text-muted font-bold text-xs">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <label
                                        htmlFor={inflationRateId}
                                        className="text-[10px] font-bold text-cq-text-muted uppercase"
                                    >
                                        Exp. Inflation Rate
                                    </label>
                                    <div className="relative w-24">
                                        <input
                                            id={inflationRateId}
                                            type="number"
                                            value={inflationRate}
                                            onChange={(e) =>
                                                setInflationRate(
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="cq-tool-input pr-8 pl-2 text-right"
                                        />
                                        <span className="absolute right-2 top-1 text-cq-text-muted font-bold text-xs">
                                            %
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button
                                    onClick={handleClear}
                                    className="text-xs text-cq-text-muted hover:text-cq-text underline"
                                >
                                    Clear Inputs
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Result Card */}
                    <div className="cq-tool-result">
                        <h3 className="text-cq-text-muted font-medium mb-1 text-sm uppercase tracking-wider">
                            Projected Balance at Age {retirementAge}
                        </h3>
                        <div className="text-4xl font-extrabold mb-2">
                            {formatCurrency(result.finalBalance)}
                        </div>
                        <div className="text-xs text-cq-text-muted mb-6">
                            Inflation Adjusted:{" "}
                            {formatCurrency(
                                result.finalBalanceInflationAdjusted,
                            )}
                        </div>

                        <div className="space-y-4 pt-4 border-t border-cq-blue/15">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-cq-text-muted">
                                    Est. Monthly Income (4% Rule)
                                </span>
                                <span className="font-bold text-lg">
                                    {formatCurrency(
                                        result.monthlyRetirementIncome,
                                    )}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-cq-text-muted">
                                    Adj. for Inflation
                                </span>
                                <span className="font-bold text-lg">
                                    {formatCurrency(
                                        result.monthlyRetirementIncomeInflationAdjusted,
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Chart & Table */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="cq-tool-panel h-100">
                        <h3 className="font-bold text-cq-text mb-4">
                            Balance Projections
                        </h3>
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
                                        id="colorBalance"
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
                                </defs>
                                <XAxis
                                    dataKey="age"
                                    tickFormatter={(val) => `${val} yo`}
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
                                    labelFormatter={(label) => `Age ${label}`}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="balance"
                                    name="Balance"
                                    stroke="#137fec"
                                    fillOpacity={1}
                                    fill="url(#colorBalance)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Simple Table */}
                    <div className="cq-tool-panel overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h3 className="font-bold text-cq-text">
                                Yearly Breakdown (Every 5 Years)
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-cq-text-muted uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="px-6 py-3">Age</th>
                                        <th className="px-6 py-3 text-right">
                                            Balance
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Salary
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Total Contrib
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {result.yearlyBreakdown
                                        .filter(
                                            (r) =>
                                                r.age % 5 === 0 ||
                                                r.age === retirementAge,
                                        )
                                        .map((row) => (
                                            <tr key={row.age}>
                                                <td className="px-6 py-3 text-cq-text font-bold">
                                                    {row.age}
                                                </td>
                                                <td className="px-6 py-3 text-right text-brand font-bold">
                                                    {formatCurrency(
                                                        row.balance,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(row.salary)}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        row.totalContributions,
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
                            Download Plan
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
        </div>
    );
}
