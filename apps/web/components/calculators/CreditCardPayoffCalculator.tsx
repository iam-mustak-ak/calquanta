"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import { calculateCreditCardPayoff } from "@workspace/financial-engines";
import {
    ArrowLeft,
    Calendar,
    ChevronDown,
    ChevronUp,
    CreditCard,
    DollarSign,
    Download,
    FileText,
    Info,
    LineChart,
    PieChart,
    RotateCcw,
    Zap,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

type CalculationMode = "fixed-payment" | "payoff-goal";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);
};

export function CreditCardPayoffCalculator() {
    const [mode, setMode] = useState<CalculationMode>("fixed-payment");
    const [balance, setBalance] = useState<string>("5000");
    const [interestRate, setInterestRate] = useState<string>("18.9");
    const [monthlyPayment, setMonthlyPayment] = useState<string>("250");
    const [payoffMonths, setPayoffMonths] = useState<string>("24");
    const [showSchedule, setShowSchedule] = useState(false);

    const result = useMemo(() => {
        try {
            const numBalance = parseFloat(balance);
            const numRate = parseFloat(interestRate);

            if (isNaN(numBalance) || isNaN(numRate) || numBalance <= 0)
                return null;

            if (mode === "fixed-payment") {
                const numPayment = parseFloat(monthlyPayment);
                if (
                    isNaN(numPayment) ||
                    numPayment <= numBalance * (numRate / 100 / 12)
                )
                    return "error-payment";
                return calculateCreditCardPayoff({
                    balance: numBalance,
                    interestRate: numRate,
                    monthlyPayment: numPayment,
                });
            } else {
                const numMonths = parseInt(payoffMonths);
                if (isNaN(numMonths) || numMonths <= 0) return null;
                return calculateCreditCardPayoff({
                    balance: numBalance,
                    interestRate: numRate,
                    payoffMonths: numMonths,
                });
            }
        } catch {
            return null;
        }
    }, [mode, balance, interestRate, monthlyPayment, payoffMonths]);

    const handleReset = () => {
        setBalance("5000");
        setInterestRate("18.9");
        setMonthlyPayment("250");
        setPayoffMonths("24");
    };

    const isError = result === "error-payment";
    const data = result && typeof result !== "string" ? result : null;

    const handleExportCSV = () => {
        if (!data) return;
        const headers = [
            "Month",
            "Payment",
            "Principal",
            "Interest",
            "Balance",
        ];
        exportToCSV(
            "credit-card-payoff-schedule.csv",
            headers,
            data.schedule,
            (row) => [
                row.month,
                row.payment.toFixed(2),
                row.principal.toFixed(2),
                row.interest.toFixed(2),
                row.remainingBalance.toFixed(2),
            ],
        );
    };

    const handleDownloadPDF = () => {
        if (!data) return;
        const headers = [
            "Month",
            "Payment",
            "Principal",
            "Interest",
            "Balance",
        ];
        const summary = [
            {
                label: "Current Balance",
                value: formatCurrency(parseFloat(balance) || 0),
            },
            { label: "Interest Rate", value: `${interestRate}%` },
            {
                label: "Monthly Payment",
                value: formatCurrency(data.monthlyPayment),
            },
            {
                label: "Total Interest",
                value: formatCurrency(data.totalInterest),
            },
            {
                label: "Total Amount Paid",
                value: formatCurrency(data.totalAmount),
            },
            { label: "Time to Payoff", value: `${data.monthsToPayoff} months` },
        ];

        exportToPDF(
            "credit-card-payoff-report.pdf",
            "Credit Card Payoff Report",
            headers,
            data.schedule,
            (row) => [
                row.month.toString(),
                formatCurrency(row.payment),
                formatCurrency(row.principal),
                formatCurrency(row.interest),
                formatCurrency(row.remainingBalance),
            ],
            summary,
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
                            Credit Card{" "}
                            <span className="text-brand">Payoff</span>{" "}
                            Calculator
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                            Calculate how long it will take to pay off your
                            credit card balance and see how much interest
                            you&apos;ll save by increasing your payments.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 print:hidden">
                        <PrintButton />
                        <button
                            onClick={handleExportCSV}
                            disabled={!data}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-all active:scale-95 text-sm disabled:opacity-50"
                        >
                            <Download className="w-4 h-4 text-brand" />
                            CSV
                        </button>
                        <button
                            onClick={handleDownloadPDF}
                            disabled={!data}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-all active:scale-95 text-sm disabled:opacity-50"
                        >
                            <FileText className="w-4 h-4 text-brand" />
                            PDF
                        </button>
                        <button
                            onClick={handleReset}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-all active:scale-95 text-sm border-2 border-transparent hover:border-slate-300 dark:hover:border-slate-600"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Reset
                        </button>
                    </div>
                </div>
            </header>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Input Controls */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                            <CreditCard className="text-brand w-6 h-6" />
                            Card Details
                        </h2>

                        <div className="space-y-8">
                            {/* Mode Selector */}
                            <div className="p-1 bg-slate-200 dark:bg-slate-800 rounded-2xl flex">
                                <button
                                    onClick={() => setMode("fixed-payment")}
                                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                        mode === "fixed-payment"
                                            ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                            : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                    }`}
                                >
                                    Fixed Payment
                                </button>
                                <button
                                    onClick={() => setMode("payoff-goal")}
                                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                        mode === "payoff-goal"
                                            ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                            : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                    }`}
                                >
                                    Payoff Goal
                                </button>
                            </div>

                            {/* Balance Input */}
                            <div className="space-y-3">
                                <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    Current Balance
                                </label>
                                <div className="relative group">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="number"
                                        value={balance}
                                        onChange={(e) =>
                                            setBalance(e.target.value)
                                        }
                                        className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-brand dark:focus:border-brand rounded-2xl py-4 pl-12 pr-6 outline-none transition-all font-bold text-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            {/* Interest Rate Input */}
                            <div className="space-y-3">
                                <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    Interest Rate (APR %)
                                </label>
                                <div className="relative group">
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors font-bold">
                                        %
                                    </div>
                                    <input
                                        type="number"
                                        value={interestRate}
                                        onChange={(e) =>
                                            setInterestRate(e.target.value)
                                        }
                                        className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-brand dark:focus:border-brand rounded-2xl py-4 px-6 outline-none transition-all font-bold text-lg"
                                        placeholder="18.9"
                                        step="0.1"
                                    />
                                </div>
                            </div>

                            {mode === "fixed-payment" ? (
                                <div className="space-y-3">
                                    <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                        Monthly Payment
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors">
                                            <DollarSign className="w-5 h-5" />
                                        </div>
                                        <input
                                            type="number"
                                            value={monthlyPayment}
                                            onChange={(e) =>
                                                setMonthlyPayment(
                                                    e.target.value,
                                                )
                                            }
                                            className={`w-full bg-white dark:bg-slate-800 border-2 ${
                                                isError
                                                    ? "border-red-500"
                                                    : "border-slate-100 dark:border-slate-700"
                                            } focus:border-brand dark:focus:border-brand rounded-2xl py-4 pl-12 pr-6 outline-none transition-all font-bold text-lg`}
                                            placeholder="250"
                                        />
                                    </div>
                                    {isError && (
                                        <p className="text-red-500 text-xs font-bold mt-2 flex items-center gap-1">
                                            <Info className="w-3 h-3" />
                                            Payment must cover monthly interest.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <label className="block text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                        Months to Payoff
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            value={payoffMonths}
                                            onChange={(e) =>
                                                setPayoffMonths(e.target.value)
                                            }
                                            className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-brand dark:focus:border-brand rounded-2xl py-4 px-6 outline-none transition-all font-bold text-lg"
                                            placeholder="24"
                                        />
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors font-bold text-sm">
                                            Months
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Extra Tip Card */}
                    <div className="bg-brand text-white rounded-[2.5rem] p-8 shadow-lg shadow-brand/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-white/20 p-3 rounded-2xl">
                                <Zap className="w-6 h-6 fill-current" />
                            </div>
                            <div>
                                <h3 className="font-black text-xl mb-1">
                                    Payoff Strategy Tip
                                </h3>
                                <p className="text-brand-light/90 text-sm leading-relaxed">
                                    Pay as much as possible to your highest
                                    interest card first (the Avalanche Method)
                                    to save more on interest and clear debt
                                    faster.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Display */}
                <div className="lg:col-span-7 space-y-6">
                    {data ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Summary Grid */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">
                                        Monthly Payment
                                    </p>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">
                                        $
                                        {data.monthlyPayment.toLocaleString(
                                            undefined,
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            },
                                        )}
                                    </p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">
                                        Time to Payoff
                                    </p>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">
                                        {Math.floor(data.monthsToPayoff / 12) >
                                            0 &&
                                            `${Math.floor(data.monthsToPayoff / 12)}yr `}
                                        {data.monthsToPayoff % 12} mo
                                    </p>
                                </div>
                                <div className="bg-brand/5 dark:bg-brand/10 border border-brand/20 rounded-3xl p-6">
                                    <p className="text-brand font-bold text-sm uppercase tracking-widest mb-2">
                                        Total Interest
                                    </p>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white">
                                        $
                                        {data.totalInterest.toLocaleString(
                                            undefined,
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            },
                                        )}
                                    </p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">
                                        Payoff Date
                                    </p>
                                    <p className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                                        <Calendar className="w-6 h-6 text-brand" />
                                        {data.payoffDate.toLocaleDateString(
                                            undefined,
                                            {
                                                month: "short",
                                                year: "numeric",
                                            },
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Total Visualization */}
                            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-10">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                                        Payment Breakdown
                                    </h3>
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-brand"></div>
                                            <span className="text-sm font-bold opacity-70">
                                                Principal
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-brand-light"></div>
                                            <span className="text-sm font-bold opacity-70">
                                                Interest
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-8 w-full bg-slate-200 dark:bg-slate-800 rounded-full flex overflow-hidden mb-6">
                                    <div
                                        className="h-full bg-brand transition-all duration-1000"
                                        style={{
                                            width: `${(parseFloat(balance) / data.totalAmount) * 100}%`,
                                        }}
                                    ></div>
                                    <div
                                        className="h-full bg-brand-light transition-all duration-1000"
                                        style={{
                                            width: `${(data.totalInterest / data.totalAmount) * 100}%`,
                                        }}
                                    ></div>
                                </div>

                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-sm font-bold opacity-50 uppercase mb-1">
                                            Total Amount Paid
                                        </p>
                                        <p className="text-4xl font-black text-brand">
                                            $
                                            {data.totalAmount.toLocaleString(
                                                undefined,
                                                {
                                                    maximumFractionDigits: 0,
                                                },
                                            )}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-brand-light uppercase mb-1">
                                            Interest Cost
                                        </p>
                                        <p className="text-2xl font-black">
                                            $
                                            {data.totalInterest.toLocaleString(
                                                undefined,
                                                {
                                                    maximumFractionDigits: 0,
                                                },
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Schedule Toggle */}
                            <div className="space-y-4">
                                <button
                                    onClick={() =>
                                        setShowSchedule(!showSchedule)
                                    }
                                    className="w-full flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-bold text-lg"
                                >
                                    <div className="flex items-center gap-3">
                                        <LineChart className="text-brand w-5 h-5" />
                                        View Payoff Schedule
                                    </div>
                                    {showSchedule ? (
                                        <ChevronUp className="w-5 h-5" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5" />
                                    )}
                                </button>

                                {showSchedule && (
                                    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl overflow-hidden animate-in slide-in-from-top-4 duration-300">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-100 dark:bg-slate-800">
                                                        <th className="px-6 py-4 font-black uppercase tracking-wider text-xs">
                                                            Month
                                                        </th>
                                                        <th className="px-6 py-4 font-black uppercase tracking-wider text-xs">
                                                            Payment
                                                        </th>
                                                        <th className="px-6 py-4 font-black uppercase tracking-wider text-xs">
                                                            Principal
                                                        </th>
                                                        <th className="px-6 py-4 font-black uppercase tracking-wider text-xs">
                                                            Interest
                                                        </th>
                                                        <th className="px-6 py-4 font-black uppercase tracking-wider text-xs text-right">
                                                            Balance
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm font-medium">
                                                    {data.schedule
                                                        .slice(0, 12)
                                                        .map((row) => (
                                                            <tr
                                                                key={row.month}
                                                                className="hover:bg-white dark:hover:bg-slate-800/50 transition-colors"
                                                            >
                                                                <td className="px-6 py-4 font-bold">
                                                                    {row.month}
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    $
                                                                    {row.payment.toFixed(
                                                                        2,
                                                                    )}
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    $
                                                                    {row.principal.toFixed(
                                                                        2,
                                                                    )}
                                                                </td>
                                                                <td className="px-6 py-4 text-red-500">
                                                                    $
                                                                    {row.interest.toFixed(
                                                                        2,
                                                                    )}
                                                                </td>
                                                                <td className="px-6 py-4 text-right font-bold">
                                                                    $
                                                                    {row.remainingBalance.toLocaleString(
                                                                        undefined,
                                                                        {
                                                                            minimumFractionDigits: 2,
                                                                            maximumFractionDigits: 2,
                                                                        },
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    {data.schedule.length >
                                                        12 && (
                                                        <tr>
                                                            <td
                                                                colSpan={5}
                                                                className="px-6 py-4 text-center text-slate-500 italic"
                                                            >
                                                                ... and{" "}
                                                                {data.schedule
                                                                    .length -
                                                                    12}{" "}
                                                                more months ...
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] opacity-50">
                            <PieChart className="w-16 h-16 text-slate-300 mb-4" />
                            <p className="text-xl font-bold text-slate-400">
                                Enter balance and APR to see analysis
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
