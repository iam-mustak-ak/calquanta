"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    AutoLoanInput,
    AutoLoanPayment,
    calculateAutoLoan,
} from "@workspace/financial-engines";
import { ArrowLeft, ChevronRight, Download, FileText, X } from "@/components/content-icons";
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

export function AutoLoanCalculator() {
    const [vehiclePrice, setVehiclePrice] = useState(35000);
    const [downPayment, setDownPayment] = useState(5000);
    const [tradeInValue, setTradeInValue] = useState(0);
    const [interestRate, setInterestRate] = useState(5.5);
    const [loanTermMonths, setLoanTermMonths] = useState(60);
    const [salesTaxRate, setSalesTaxRate] = useState(7);
    const [fees, setFees] = useState(500);

    const vehiclePriceId = useId();
    const downPaymentId = useId();
    const tradeInId = useId();
    const interestRateId = useId();
    const loanTermId = useId();
    const salesTaxId = useId();
    const feesId = useId();

    const [isFullTableOpen, setIsFullTableOpen] = useState(false);

    // Derived Input
    const input: AutoLoanInput = useMemo(
        () => ({
            vehiclePrice,
            downPayment,
            tradeInValue,
            interestRate,
            loanTermMonths,
            salesTaxRate,
            fees,
        }),
        [
            vehiclePrice,
            downPayment,
            tradeInValue,
            interestRate,
            loanTermMonths,
            salesTaxRate,
            fees,
        ],
    );

    const result = useMemo(() => calculateAutoLoan(input), [input]);

    const chartData = [
        { name: "Principal", value: result.totalPrincipal, color: "#137fec" },
        { name: "Interest", value: result.totalInterest, color: "#f43f5e" },
        { name: "Tax", value: result.totalTax, color: "#fbbf24" },
        { name: "Fees", value: fees, color: "#10b981" },
    ];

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
            "auto-loan-amortization.csv",
            headers,
            result.amortizationSchedule,
            (payment: AutoLoanPayment) => [
                payment.paymentNumber,
                payment.paymentDate.toLocaleDateString(),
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
            { label: "Vehicle Price", value: formatCurrency(vehiclePrice) },
            {
                label: "Amount Financed",
                value: formatCurrency(result.totalPrincipal),
            },
            { label: "Interest Rate", value: `${interestRate}%` },
            {
                label: "Monthly Payment",
                value: formatCurrency(result.monthlyPayment),
            },
        ];

        exportToPDF(
            "auto-loan-report.pdf",
            "Auto Loan Amortization Schedule",
            headers,
            result.amortizationSchedule,
            (payment: AutoLoanPayment) => [
                payment.paymentNumber.toString(),
                payment.paymentDate.toLocaleDateString(),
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
                    Auto Loan Calculator with Tax and Trade-In
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Calculate your monthly car payment and see how much interest
                    you&apos;ll pay over the life of the loan.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    <div className="space-y-6">
                        {/* Vehicle Price */}
                        <div className="space-y-3">
                            <label
                                htmlFor={vehiclePriceId}
                                className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                            >
                                Vehicle Price
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-brand font-extrabold text-sm">
                                    $
                                </span>
                                <input
                                    id={vehiclePriceId}
                                    type="number"
                                    value={vehiclePrice}
                                    onChange={(e) =>
                                        setVehiclePrice(Number(e.target.value))
                                    }
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-brand rounded transition-colors outline-none"
                                />
                            </div>
                            <input
                                type="range"
                                aria-label="Vehicle Price Slider"
                                min="5000"
                                max="150000"
                                step="500"
                                value={vehiclePrice}
                                onChange={(e) =>
                                    setVehiclePrice(Number(e.target.value))
                                }
                                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Down Payment & Trade-In */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor={downPaymentId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Down Payment
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">
                                        $
                                    </span>
                                    <input
                                        id={downPaymentId}
                                        type="number"
                                        value={downPayment}
                                        onChange={(e) =>
                                            setDownPayment(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={tradeInId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Trade-In Value
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">
                                        $
                                    </span>
                                    <input
                                        id={tradeInId}
                                        type="number"
                                        value={tradeInValue}
                                        onChange={(e) =>
                                            setTradeInValue(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Interest Rate & Term */}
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
                                    htmlFor={loanTermId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Loan Term (Months)
                                </label>
                                <select
                                    id={loanTermId}
                                    value={loanTermMonths}
                                    onChange={(e) =>
                                        setLoanTermMonths(
                                            Number(e.target.value),
                                        )
                                    }
                                    className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                >
                                    <option value="36">36 Months</option>
                                    <option value="48">48 Months</option>
                                    <option value="60">60 Months</option>
                                    <option value="72">72 Months</option>
                                    <option value="84">84 Months</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                Taxes & Fees
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={salesTaxId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Sales Tax
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={salesTaxId}
                                            type="number"
                                            step="0.1"
                                            value={salesTaxRate}
                                            onChange={(e) =>
                                                setSalesTaxRate(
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
                                        htmlFor={feesId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Fees (Doc/Title)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold">
                                            $
                                        </span>
                                        <input
                                            id={feesId}
                                            type="number"
                                            value={fees}
                                            onChange={(e) =>
                                                setFees(Number(e.target.value))
                                            }
                                            className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="pt-2 flex justify-end">
                                <button
                                    onClick={() => {
                                        setVehiclePrice(0);
                                        setDownPayment(0);
                                        setTradeInValue(0);
                                        setInterestRate(0);
                                        setLoanTermMonths(60);
                                        setSalesTaxRate(0);
                                        setFees(0);
                                    }}
                                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline"
                                >
                                    Clear Inputs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="w-full h-64 md:w-1/2 min-w-[200px] relative">
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={entry.color}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="text-center mt-[-150px] pointer-events-none">
                                    <span className="text-xs font-bold text-slate-400 uppercase block">
                                        Monthly Payment
                                    </span>
                                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white block">
                                        {formatCurrency(result.monthlyPayment)}
                                    </span>
                                </div>
                                <div className="h-[20px]"></div>
                            </div>

                            <div className="grow space-y-4 w-full md:w-1/2">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Loan Breakdown
                                </h2>
                                <ul className="space-y-3">
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#137fec]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Amount Financed
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.totalPrincipal,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#f43f5e]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Total Interest
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.totalInterest,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#fbbf24]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Sales Tax
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(result.totalTax)}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Fees
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(fees)}
                                        </span>
                                    </li>
                                </ul>
                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <div className="flex justify-between items-end">
                                        <p className="text-xs font-bold text-slate-400 uppercase">
                                            Total Cost
                                        </p>
                                        <p className="text-xl font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(result.totalCost)}
                                        </p>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Vehicle + Tax + Fees + Interest
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Amortization Snippet */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-white">
                                Payment Schedule
                            </h3>
                            <button
                                onClick={() => setIsFullTableOpen(true)}
                                className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                                Full Table <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="px-6 py-3">Month</th>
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
                                        .slice(0, 5)
                                        .map((payment) => (
                                            <tr key={payment.paymentNumber}>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                    {payment.paymentNumber}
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
                            Download Report
                        </button>
                        <button
                            onClick={handleExportCSV}
                            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-3 px-4 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        >
                            <FileText className="w-5 h-5" />
                            Export to CSV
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
                                            Month
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50 dark:bg-slate-800">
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
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {payment.paymentDate.toLocaleDateString()}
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
