"use client";

import { InputField } from "@/components/calculators/FinanceCalculator";
import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateLoanPayoff,
    LoanPayoffInput,
    LoanPayoffResult,
} from "@workspace/financial-engines";
import { format } from "date-fns";
import { ArrowLeft, Banknote, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export function StudentLoanRepaymentCalculator() {
    const [balance, setBalance] = useState<string>("30000");
    const [interestRate, setInterestRate] = useState<string>("5.5");
    const [monthlyPayment, setMonthlyPayment] = useState<string>("325.56"); // Standard 10yr amount for 30k

    const [result, setResult] = useState<LoanPayoffResult | null>(null);

    useEffect(() => {
        calculate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [balance, interestRate, monthlyPayment]);

    const calculate = () => {
        const bal = parseFloat(balance);
        const rate = parseFloat(interestRate);
        const payment = parseFloat(monthlyPayment);

        if (
            !isNaN(bal) &&
            bal > 0 &&
            !isNaN(rate) &&
            rate >= 0 &&
            !isNaN(payment) &&
            payment > 0
        ) {
            const input: LoanPayoffInput = {
                balance: bal,
                rate,
                monthlyPayment: payment,
            };

            const res = calculateLoanPayoff(input);
            setResult(res);
        } else {
            setResult(null);
        }
    };

    const handleClear = () => {
        setBalance("30000");
        setInterestRate("5.5");
        setMonthlyPayment("325.56");
    };

    const formatMoney = (val: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(val);

    // Prepare chart data (balance over time)
    // Downsample if too many points for performance
    const chartData = result?.schedule
        ? result.schedule.filter(
              (_, i) => i % Math.ceil(result.schedule.length / 50) === 0,
          )
        : [];

    // Add start point (month 0)
    if (
        result &&
        chartData &&
        chartData.length > 0 &&
        chartData[0]?.month !== 0
    ) {
        // Create pseudo point at 0 checked
    }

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
                        <Banknote className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Student Loan Payoff Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Find out exactly when you&apos;ll be debt-free based on your
                    monthly budget. Visualize your payoff timeline and see total
                    interest costs.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 h-fit">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Your Plan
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
                            label="Loan Balance ($)"
                            value={balance}
                            onChange={setBalance}
                            placeholder="e.g. 30000"
                        />
                        <InputField
                            label="Interest Rate (%)"
                            value={interestRate}
                            onChange={setInterestRate}
                            placeholder="e.g. 5.5"
                        />
                        <div className="p-4 bg-brand/5 rounded-lg border border-brand/10">
                            <InputField
                                label="Monthly Payment Budget ($)"
                                value={monthlyPayment}
                                onChange={setMonthlyPayment}
                                placeholder="Amount you can pay"
                                hint="Higher payments reduce interest significantly!"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-2 space-y-6">
                    {result ? (
                        result.isUnpayable ? (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
                                <h3 className="text-red-600 dark:text-red-400 font-bold text-lg mb-2">
                                    Payment Too Low
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Your monthly payment of{" "}
                                    <strong>
                                        {formatMoney(
                                            parseFloat(monthlyPayment),
                                        )}
                                    </strong>{" "}
                                    is less than the monthly interest. You need
                                    to pay at least{" "}
                                    <strong>
                                        {formatMoney(
                                            (parseFloat(balance) *
                                                parseFloat(interestRate)) /
                                                1200,
                                        )}
                                    </strong>{" "}
                                    just to cover interest.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Summary Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <SummaryCard
                                        label="Time to Payoff"
                                        value={`${result.years} Years`}
                                        subtext={`${result.months} months total`}
                                        highlight
                                    />
                                    <SummaryCard
                                        label="Payoff Date"
                                        value={format(
                                            result.payoffDate,
                                            "MMM yyyy",
                                        )}
                                        color="text-emerald-500"
                                    />
                                    <SummaryCard
                                        label="Total Interest Paid"
                                        value={formatMoney(
                                            result.totalInterest,
                                        )}
                                        color="text-slate-600 dark:text-slate-400"
                                    />
                                </div>

                                {/* Chart */}
                                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 flex flex-col justify-center items-center">
                                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 w-full text-left">
                                        Payoff Timeline (Balance Over Time)
                                    </h3>
                                    <div className="h-72 w-full min-h-[300px]">
                                        <ResponsiveContainer
                                            width="100%"
                                            height="100%"
                                        >
                                            <AreaChart
                                                data={chartData}
                                                margin={{
                                                    top: 10,
                                                    right: 10,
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
                                                    stroke="#e2e8f0"
                                                />
                                                <XAxis
                                                    dataKey="date"
                                                    tickFormatter={(date) =>
                                                        format(date, "yyyy")
                                                    }
                                                    tick={{
                                                        fontSize: 12,
                                                        fill: "#64748b",
                                                    }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                    minTickGap={30}
                                                />
                                                <YAxis
                                                    tickFormatter={(val) =>
                                                        `$${val / 1000}k`
                                                    }
                                                    tick={{
                                                        fontSize: 12,
                                                        fill: "#64748b",
                                                    }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                />
                                                <Tooltip
                                                    formatter={(
                                                        value:
                                                            | number
                                                            | undefined,
                                                    ) => [
                                                        value !== undefined
                                                            ? formatMoney(value)
                                                            : "",
                                                        "Remaining Balance",
                                                    ]}
                                                    labelFormatter={(label) =>
                                                        format(
                                                            label,
                                                            "MMM yyyy",
                                                        )
                                                    }
                                                    contentStyle={{
                                                        borderRadius: "8px",
                                                        border: "none",
                                                        boxShadow:
                                                            "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                                    }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="balance"
                                                    stroke="#10b981"
                                                    strokeWidth={3}
                                                    fillOpacity={1}
                                                    fill="url(#colorBalance)"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="flex justify-end print:hidden">
                                    <PrintButton />
                                </div>
                            </>
                        )
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 p-10 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                            <Banknote className="w-12 h-12 mb-4 opacity-20" />
                            <p>
                                Enter loan details to see your payoff timeline.
                            </p>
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
                <div className="text-xs font-medium text-slate-400 mt-1">
                    {subtext}
                </div>
            )}
        </div>
    );
}
