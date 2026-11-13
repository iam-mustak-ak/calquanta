"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    calculateSimpleLoan,
    SimpleLoanInput,
    SimpleLoanPayment,
} from "@workspace/financial-engines";
import { format } from "date-fns";
import { ArrowLeft, ChevronRight, Download, FileText, X } from "@/components/content-icons";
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

export function AmortizationCalculator() {
    const [loanAmount, setLoanAmount] = useState(250000);
    const [interestRate, setInterestRate] = useState(6.5);
    const [loanTermYears, setLoanTermYears] = useState(30);
    const [startDate, setStartDate] = useState(new Date());

    const loanAmountId = useId();
    const interestRateId = useId();
    const loanTermId = useId();
    const startDateId = useId();

    const [isFullTableOpen, setIsFullTableOpen] = useState(false);

    const input: SimpleLoanInput = useMemo(
        () => ({
            loanAmount,
            interestRate,
            loanTermYears,
            startDate,
        }),
        [loanAmount, interestRate, loanTermYears, startDate],
    );

    const result = useMemo(() => calculateSimpleLoan(input), [input]);

    // Downsample chart data for performance if needed, but for 360 points it's fine.
    // Let's sample every year (12th payment) to keep chart clean if it's long
    const chartData = useMemo(() => {
        return result.amortizationSchedule.filter(
            (p) =>
                p.paymentNumber === 1 ||
                p.paymentNumber % 12 === 0 ||
                p.paymentNumber === result.amortizationSchedule.length,
        );
    }, [result.amortizationSchedule]);

    const handleExportCSV = () => {
        const headers = [
            "Payment #",
            "Date",
            "Principal",
            "Interest",
            "Balance",
            "Total Payment",
        ];

        exportToCSV(
            "amortization-schedule.csv",
            headers,
            result.amortizationSchedule,
            (payment: SimpleLoanPayment) => [
                payment.paymentNumber,
                format(payment.paymentDate, "MM/dd/yyyy"),
                payment.principalPayload,
                payment.interestPayload,
                payment.remainingBalance,
                payment.totalPayment,
            ],
        );
    };

    const handleDownloadPDF = () => {
        const headers = ["#", "Date", "Principal", "Interest", "Balance"];

        const summary = [
            { label: "Loan Amount", value: formatCurrency(loanAmount) },
            { label: "Interest Rate", value: `${interestRate}%` },
            { label: "Term", value: `${loanTermYears} Years` },
            {
                label: "Monthly Payment",
                value: formatCurrency(result.monthlyPayment),
            },
        ];

        exportToPDF(
            "amortization-report.pdf",
            "Amortization Schedule",
            headers,
            result.amortizationSchedule,
            (payment: SimpleLoanPayment) => [
                payment.paymentNumber.toString(),
                format(payment.paymentDate, "MM/dd/yyyy"),
                formatCurrency(payment.principalPayload),
                formatCurrency(payment.interestPayload),
                formatCurrency(payment.remainingBalance),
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
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
                    Loan Amortization Schedule Calculator
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Visualize your loan repayment timeline. See exactly how much
                    of your payment goes toward principal versus interest each
                    month.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    <div className="space-y-6">
                        {/* Loan Amount */}
                        <div className="space-y-3">
                            <label
                                htmlFor={loanAmountId}
                                className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                            >
                                Loan Amount
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-brand font-extrabold text-sm">
                                    $
                                </span>
                                <input
                                    id={loanAmountId}
                                    type="number"
                                    value={loanAmount}
                                    onChange={(e) =>
                                        setLoanAmount(Number(e.target.value))
                                    }
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-brand rounded transition-colors outline-none"
                                />
                            </div>
                            <input
                                type="range"
                                aria-label="Loan Amount Slider"
                                min="10000"
                                max="1000000"
                                step="5000"
                                value={loanAmount}
                                onChange={(e) =>
                                    setLoanAmount(Number(e.target.value))
                                }
                                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Interest Rate */}
                        <div className="space-y-2">
                            <label
                                htmlFor={interestRateId}
                                className="text-xs font-bold text-slate-500 uppercase"
                            >
                                Interest Rate (%)
                            </label>
                            <div className="relative">
                                <input
                                    id={interestRateId}
                                    type="number"
                                    step="0.1"
                                    value={interestRate}
                                    onChange={(e) =>
                                        setInterestRate(Number(e.target.value))
                                    }
                                    className="w-full pr-8 pl-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                />
                                <span className="absolute right-3 top-2.5 text-slate-400 font-bold">
                                    %
                                </span>
                            </div>
                        </div>

                        {/* Loan Term */}
                        <div className="space-y-2">
                            <label
                                htmlFor={loanTermId}
                                className="text-xs font-bold text-slate-500 uppercase"
                            >
                                Loan Term (Years)
                            </label>
                            <div className="relative">
                                <input
                                    id={loanTermId}
                                    type="number"
                                    value={loanTermYears}
                                    onChange={(e) =>
                                        setLoanTermYears(Number(e.target.value))
                                    }
                                    className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                />
                            </div>
                        </div>

                        {/* Start Date */}
                        <div className="space-y-2">
                            <label
                                htmlFor={startDateId}
                                className="text-xs font-bold text-slate-500 uppercase"
                            >
                                Start Date
                            </label>
                            <input
                                id={startDateId}
                                type="date"
                                value={format(startDate, "yyyy-MM-dd")}
                                onChange={(e) => {
                                    if (e.target.valueAsDate) {
                                        setStartDate(e.target.valueAsDate);
                                    }
                                }}
                                className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                            />
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button
                                onClick={() => {
                                    setLoanAmount(0);
                                    setInterestRate(0);
                                    setLoanTermYears(0);
                                    setStartDate(new Date());
                                }}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline"
                            >
                                Clear Inputs
                            </button>
                        </div>

                        {/* Summary Card */}
                        <div className="bg-brand/5 dark:bg-brand/10 rounded-lg p-5 border border-brand/10 space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Monthly Payment
                                </span>
                                <span className="text-xl font-extrabold text-brand">
                                    {formatCurrency(result.monthlyPayment)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Total Interest
                                </span>
                                <span className="text-lg font-bold text-slate-900 dark:text-white">
                                    {formatCurrency(result.totalInterest)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    Payoff Date
                                </span>
                                <span className="text-lg font-bold text-slate-900 dark:text-white">
                                    {format(result.payoffDate, "MMM yyyy")}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Visualization & Results */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Chart */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                            Loan Balance Over Time
                        </h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer>
                                <AreaChart data={chartData}>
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
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#e2e8f0"
                                    />
                                    <XAxis
                                        dataKey="paymentDate"
                                        tickFormatter={(date) =>
                                            new Date(date).getFullYear() + ""
                                        }
                                        stroke="#94a3b8"
                                        tick={{ fontSize: 12 }}
                                        tickLine={false}
                                        axisLine={false}
                                        minTickGap={30}
                                    />
                                    <YAxis
                                        stroke="#94a3b8"
                                        tick={{ fontSize: 12 }}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(val) =>
                                            `$${val / 1000}k`
                                        }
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
                                        labelFormatter={(label) =>
                                            format(new Date(label), "MMM yyyy")
                                        }
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="remainingBalance"
                                        name="Balance"
                                        stroke="#137fec"
                                        fillOpacity={1}
                                        fill="url(#colorBalance)"
                                        strokeWidth={3}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Table Preview */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-white">
                                Schedule (First 12 Payments)
                            </h3>
                            <button
                                onClick={() => setIsFullTableOpen(true)}
                                className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                                View Full Schedule{" "}
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="px-6 py-3">No.</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3 text-right">
                                            Principal
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {result.amortizationSchedule
                                        .slice(0, 12)
                                        .map((payment) => (
                                            <tr key={payment.paymentNumber}>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                    {payment.paymentNumber}
                                                </td>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400">
                                                    {format(
                                                        payment.paymentDate,
                                                        "MMM yyyy",
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.principalPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.interestPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-900 dark:text-white font-bold">
                                                    {formatCurrency(
                                                        payment.remainingBalance,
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
                            Download PDF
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
                                Full Amortization Schedule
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
                                            No.
                                        </th>
                                        <th className="px-6 py-3 bg-slate-50 dark:bg-slate-800">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Principal
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
                                            Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {result.amortizationSchedule.map(
                                        (payment) => (
                                            <tr
                                                key={payment.paymentNumber}
                                                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                            >
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                    {payment.paymentNumber}
                                                </td>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400">
                                                    {format(
                                                        payment.paymentDate,
                                                        "MMM yyyy",
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.principalPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.interestPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-900 dark:text-white font-bold">
                                                    {formatCurrency(
                                                        payment.remainingBalance,
                                                    )}
                                                </td>
                                            </tr>
                                        ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
