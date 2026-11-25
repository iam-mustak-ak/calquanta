"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import { calculateCreditCardPayoff } from "@workspace/financial-engines";
import {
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
        <div className="cq-tool">
            <ToolHeader
                title="Credit Card Payoff Calculator"
                intro="Calculate how long it will take to pay off your credit card balance and see how much interest you&apos;ll save by increasing your payments."
                actions={<><PrintButton text="Print" /><button type="button" onClick={handleExportCSV} disabled={!data} className="cq-tool-action"><Download className="w-4 h-4 text-brand" /> CSV</button><button type="button" onClick={handleDownloadPDF} disabled={!data} className="cq-tool-action"><FileText className="w-4 h-4 text-brand" /> PDF</button><button type="button" onClick={handleReset} className="cq-tool-action"><RotateCcw className="w-4 h-4" /> Reset</button></>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Input Controls */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="cq-tool-panel">
                        <h2 className="text-2xl font-black text-cq-text mb-8 flex items-center gap-3">
                            <CreditCard className="text-brand w-6 h-6" />
                            Card Details
                        </h2>

                        <div className="space-y-8">
                            {/* Mode Selector */}
                            <div className="p-1 bg-cq-bg-subtle rounded-cq-md flex">
                                <button
                                    onClick={() => setMode("fixed-payment")}
                                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                        mode === "fixed-payment"
                                            ? "bg-white text-brand shadow-sm"
                                            : "text-cq-text-muted hover:text-cq-text"
                                    }`}
                                >
                                    Fixed Payment
                                </button>
                                <button
                                    onClick={() => setMode("payoff-goal")}
                                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                        mode === "payoff-goal"
                                            ? "bg-white text-brand shadow-sm"
                                            : "text-cq-text-muted hover:text-cq-text"
                                    }`}
                                >
                                    Payoff Goal
                                </button>
                            </div>

                            {/* Balance Input */}
                            <div className="space-y-3">
                                <label htmlFor="credit-card-payoff-current-balance" className="block text-sm font-black text-cq-text uppercase tracking-wider">
                                    Current Balance
                                </label>
                                <div className="relative group">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-cq-text-muted group-focus-within:text-brand transition-colors">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <input
 id="credit-card-payoff-current-balance"
                                        type="number"
                                        value={balance}
                                        onChange={(e) =>
                                            setBalance(e.target.value)
                                        }
                                        className="cq-tool-input pl-12 font-bold"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            {/* Interest Rate Input */}
                            <div className="space-y-3">
                                <label htmlFor="credit-card-payoff-interest-rate-apr" className="block text-sm font-black text-cq-text uppercase tracking-wider">
                                    Interest Rate (APR %)
                                </label>
                                <div className="relative group">
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 text-cq-text-muted group-focus-within:text-brand transition-colors font-bold">
                                        %
                                    </div>
                                    <input
 id="credit-card-payoff-interest-rate-apr"
                                        type="number"
                                        value={interestRate}
                                        onChange={(e) =>
                                            setInterestRate(e.target.value)
                                        }
                                        className="cq-tool-input font-bold"
                                        placeholder="18.9"
                                        step="0.1"
                                    />
                                </div>
                            </div>

                            {mode === "fixed-payment" ? (
                                <div className="space-y-3">
                                    <label htmlFor="credit-card-payoff-monthly-payment" className="block text-sm font-black text-cq-text uppercase tracking-wider">
                                        Monthly Payment
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-cq-text-muted group-focus-within:text-brand transition-colors">
                                            <DollarSign className="w-5 h-5" />
                                        </div>
                                        <input
 id="credit-card-payoff-monthly-payment"
                                            type="number"
                                            value={monthlyPayment}
                                            onChange={(e) =>
                                                setMonthlyPayment(
                                                    e.target.value,
                                                )
                                            }
                                            className={`w-full bg-white border-2 ${
                                                isError
                                                    ? "border-red-500"
                                                    : "border-slate-100"
                                            } focus:border-brand rounded-cq-lg py-4 pl-12 pr-6 outline-none transition-all font-bold text-lg`}
                                            placeholder="250"
                                        />
                                    </div>
                                    {isError && (
                                        <p className="text-red-700 text-xs font-bold mt-2 flex items-center gap-1">
                                            <Info className="w-3 h-3" />
                                            Payment must cover monthly interest.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <label htmlFor="credit-card-payoff-months-to-payoff" className="block text-sm font-black text-cq-text uppercase tracking-wider">
                                        Months to Payoff
                                    </label>
                                    <div className="relative group">
                                        <input
 id="credit-card-payoff-months-to-payoff"
                                            type="number"
                                            value={payoffMonths}
                                            onChange={(e) =>
                                                setPayoffMonths(e.target.value)
                                            }
                                            className="cq-tool-input font-bold"
                                            placeholder="24"
                                        />
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-cq-text-muted group-focus-within:text-brand transition-colors font-bold text-sm">
                                            Months
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Extra Tip Card */}
                    <div className="cq-tool-result rounded-cq-lg relative overflow-hidden group">
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-cq-bg p-3 rounded-cq-lg">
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
                                <div className="cq-tool-tile">
                                    <p className="text-cq-text-muted text-sm font-bold uppercase tracking-widest mb-2">
                                        Monthly Payment
                                    </p>
                                    <p className="text-3xl font-black text-cq-text">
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
                                <div className="cq-tool-tile">
                                    <p className="text-cq-text-muted text-sm font-bold uppercase tracking-widest mb-2">
                                        Time to Payoff
                                    </p>
                                    <p className="text-3xl font-black text-cq-text">
                                        {Math.floor(data.monthsToPayoff / 12) >
                                            0 &&
                                            `${Math.floor(data.monthsToPayoff / 12)}yr `}
                                        {data.monthsToPayoff % 12} mo
                                    </p>
                                </div>
                                <div className="bg-brand/5 border border-brand/20 rounded-cq-lg p-6">
                                    <p className="text-brand font-bold text-sm uppercase tracking-widest mb-2">
                                        Total Interest
                                    </p>
                                    <p className="text-3xl font-black text-cq-text">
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
                                <div className="cq-tool-tile">
                                    <p className="text-cq-text-muted text-sm font-bold uppercase tracking-widest mb-2">
                                        Payoff Date
                                    </p>
                                    <p className="text-3xl font-black text-cq-text flex items-center gap-2">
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
                            <div className="cq-tool-panel">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-2xl font-black text-cq-text">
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

                                <div className="h-8 w-full bg-slate-200 rounded-full flex overflow-hidden mb-6">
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
                                    className="w-full flex items-center justify-between p-6 bg-slate-50 border border-slate-200 rounded-cq-lg hover:bg-slate-100 transition-all font-bold text-lg"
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
                                    <div className="cq-tool-panel p-0 sm:p-0 overflow-hidden animate-in slide-in-from-top-4 duration-300">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-slate-100">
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
                                                <tbody className="divide-y divide-slate-200 text-sm font-medium">
                                                    {data.schedule
                                                        .slice(0, 12)
                                                        .map((row) => (
                                                            <tr
                                                                key={row.month}
                                                                className="hover:bg-white transition-colors"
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
                                                                <td className="px-6 py-4 text-red-700">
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
                                                                className="px-6 py-4 text-center text-cq-text-muted italic"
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
                        <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-cq-border rounded-cq-lg opacity-50">
                            <PieChart className="w-16 h-16 text-slate-300 mb-4" />
                            <p className="text-xl font-bold text-cq-text-muted">
                                Enter balance and APR to see analysis
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
