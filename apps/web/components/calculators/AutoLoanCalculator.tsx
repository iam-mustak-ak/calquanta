"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    AutoLoanInput,
    AutoLoanPayment,
    calculateAutoLoan,
} from "@workspace/financial-engines";
import { ChevronRight, Download, FileText, X } from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Auto Loan Calculator with Tax and Trade-In"
                intro="Calculate your monthly car payment and see how much interest you&apos;ll pay over the life of the loan."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="cq-tool-panel lg:col-span-5">
                    <div className="space-y-6">
                        {/* Vehicle Price */}
                        <div className="space-y-3">
                            <label
                                htmlFor={vehiclePriceId}
                                className="text-sm font-bold text-cq-text uppercase tracking-wider"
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
                                    className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 focus:border-brand rounded transition-colors outline-none"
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
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                        </div>

                        {/* Down Payment & Trade-In */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label
                                    htmlFor={downPaymentId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Down Payment
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-cq-text-muted font-bold">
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
                                        className="cq-tool-input pl-7 pr-3"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label
                                    htmlFor={tradeInId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
                                >
                                    Trade-In Value
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-cq-text-muted font-bold">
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
                                        className="cq-tool-input pl-7 pr-3"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Interest Rate & Term */}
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
                                    htmlFor={loanTermId}
                                    className="text-xs font-bold text-cq-text-muted uppercase"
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
                                    className="cq-tool-input"
                                >
                                    <option value="36">36 Months</option>
                                    <option value="48">48 Months</option>
                                    <option value="60">60 Months</option>
                                    <option value="72">72 Months</option>
                                    <option value="84">84 Months</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100 space-y-4">
                            <h2 className="text-sm font-bold text-cq-text">
                                Taxes & Fees
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={salesTaxId}
                                        className="text-xs font-bold text-cq-text-muted uppercase"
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
                                            className="cq-tool-input pr-8 pl-3"
                                        />
                                        <span className="absolute right-3 top-2.5 text-cq-text-muted font-bold">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label
                                        htmlFor={feesId}
                                        className="text-xs font-bold text-cq-text-muted uppercase"
                                    >
                                        Fees (Doc/Title)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-cq-text-muted font-bold">
                                            $
                                        </span>
                                        <input
                                            id={feesId}
                                            type="number"
                                            value={fees}
                                            onChange={(e) =>
                                                setFees(Number(e.target.value))
                                            }
                                            className="cq-tool-input pl-7 pr-3"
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
                                    className="text-xs text-cq-text-muted hover:text-cq-text underline"
                                >
                                    Clear Inputs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="cq-tool-result">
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
                                    <span className="text-xs font-bold text-cq-text-muted uppercase block">
                                        Monthly Payment
                                    </span>
                                    <span className="text-2xl font-extrabold text-cq-text block">
                                        {formatCurrency(result.monthlyPayment)}
                                    </span>
                                </div>
                                <div className="h-[20px]"></div>
                            </div>

                            <div className="grow space-y-4 w-full md:w-1/2">
                                <h2 className="text-lg font-bold text-cq-text">
                                    Loan Breakdown
                                </h2>
                                <ul className="space-y-3">
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#137fec]"></div>
                                            <span className="text-cq-text-muted">
                                                Amount Financed
                                            </span>
                                        </div>
                                        <span className="font-bold text-cq-text">
                                            {formatCurrency(
                                                result.totalPrincipal,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#f43f5e]"></div>
                                            <span className="text-cq-text-muted">
                                                Total Interest
                                            </span>
                                        </div>
                                        <span className="font-bold text-cq-text">
                                            {formatCurrency(
                                                result.totalInterest,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#fbbf24]"></div>
                                            <span className="text-cq-text-muted">
                                                Sales Tax
                                            </span>
                                        </div>
                                        <span className="font-bold text-cq-text">
                                            {formatCurrency(result.totalTax)}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
                                            <span className="text-cq-text-muted">
                                                Fees
                                            </span>
                                        </div>
                                        <span className="font-bold text-cq-text">
                                            {formatCurrency(fees)}
                                        </span>
                                    </li>
                                </ul>
                                <div className="pt-4 border-t border-slate-100">
                                    <div className="flex justify-between items-end">
                                        <p className="text-xs font-bold text-cq-text-muted uppercase">
                                            Total Cost
                                        </p>
                                        <p className="text-xl font-bold text-cq-text">
                                            {formatCurrency(result.totalCost)}
                                        </p>
                                    </div>
                                    <p className="text-xs text-cq-text-muted mt-1">
                                        Vehicle + Tax + Fees + Interest
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Amortization Snippet */}
                    <div className="cq-tool-panel overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100">
                            <h2 className="font-bold text-cq-text">
                                Payment Schedule
                            </h2>
                            <button
                                onClick={() => setIsFullTableOpen(true)}
                                className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                                Full Table <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-cq-text-muted uppercase text-[10px] font-bold">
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
                                <tbody className="divide-y divide-slate-100">
                                    {result.amortizationSchedule
                                        .slice(0, 5)
                                        .map((payment) => (
                                            <tr key={payment.paymentNumber}>
                                                <td className="px-6 py-3 text-cq-text-muted font-medium">
                                                    {payment.paymentNumber}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        payment.principalPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        payment.interestPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text font-bold">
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
                            Export to CSV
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
                                Full Amortization Schedule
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
                                            Month
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Principal
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right bg-slate-50">
                                            Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {result.amortizationSchedule.map(
                                        (payment) => (
                                            <tr
                                                key={payment.paymentNumber}
                                                className="hover:bg-slate-50 transition-colors"
                                            >
                                                <td className="px-6 py-3 text-cq-text-muted font-medium">
                                                    {payment.paymentNumber}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {payment.paymentDate.toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        payment.principalPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text-muted">
                                                    {formatCurrency(
                                                        payment.interestPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-cq-text font-bold">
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
