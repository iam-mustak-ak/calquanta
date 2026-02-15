"use client";

import { calculateMortgage, MortgageInput } from "@workspace/financial-engines";
import { ArrowLeft, ChevronRight, Download, FileText } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);
};

export function MortgageCalculator() {
    // We need to derive "Home Price" vs "Down Payment" because input takes loan amount.
    // We'll store homePrice and downPayment in state, and derive input.loanAmount.
    const [homePrice, setHomePrice] = useState(540000);
    const [downPayment, setDownPayment] = useState(90000);

    // Percent is derived for display, but also used to update amount if user changes percent.
    const [downPaymentPercent, setDownPaymentPercent] = useState(16.6); // Approx

    const [otherInput, setOtherInput] = useState<
        Omit<MortgageInput, "loanAmount">
    >({
        interestRate: 6.5,
        loanTermYears: 30,
        propertyTax: 4500, // Annual
        homeInsurance: 1440, // Annual
        pmi: 0,
        hoaFees: 0,
    });

    // Calculate full input object
    const input: MortgageInput = {
        ...otherInput,
        loanAmount: homePrice - downPayment,
    };

    // Calculate result synchronously (or memoized)
    const result = calculateMortgage(input);

    const handleHomePriceChange = (value: number) => {
        setHomePrice(value);
        // If down payment exceeds home price, cap it.
        // Otherwise keep amount constant (standard behavior) or percent constant?
        // Let's keep percent constant as it's more common in calculators when changing price.
        // Actually, typical calculators might keep amount constant unless it's impossible.
        // Let's stick to keeping amount constant unless it's > price.
        if (downPayment > value) {
            setDownPayment(value);
            setDownPaymentPercent(100);
        } else {
            // Recalculate percent based on new home price
            const percent = (downPayment / value) * 100;
            setDownPaymentPercent(percent);
        }
    };

    const handleDownPaymentAmountChange = (value: number) => {
        const newAmount = Math.min(value, homePrice);
        setDownPayment(newAmount);
        setDownPaymentPercent((newAmount / homePrice) * 100);
    };

    const handleDownPaymentPercentChange = (value: number) => {
        const newPercent = Math.min(value, 100);
        setDownPaymentPercent(newPercent);
        setDownPayment((homePrice * newPercent) / 100);
    };

    const chartData = [
        {
            name: "Principal & Interest",
            value: result.monthlyPrincipalAndInterest,
            color: "#137fec",
        },
        {
            name: "Property Tax",
            value: (input.propertyTax || 0) / 12,
            color: "#fbbf24",
        },
        {
            name: "Home Insurance",
            value: (input.homeInsurance || 0) / 12,
            color: "#10b981",
        },
        {
            name: "HOA & PMI",
            value: (input.hoaFees || 0) + (input.pmi || 0),
            color: "#f43f5e",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
                    Mortgage Calculator
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Estimate your monthly mortgage payments based on home price,
                    down payment, and current interest rates.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    <div className="space-y-6">
                        {/* Home Price */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    Home Price
                                </label>
                                <span className="text-xl font-extrabold text-brand">
                                    {formatCurrency(homePrice)}
                                </span>
                            </div>
                            <input
                                type="range"
                                min="50000"
                                max="2000000"
                                step="5000"
                                value={homePrice}
                                onChange={(e) =>
                                    handleHomePriceChange(
                                        Number(e.target.value),
                                    )
                                }
                                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand"
                            />
                            <div className="flex justify-between text-xs text-slate-400 font-medium">
                                <span>$50k</span>
                                <span>$2M</span>
                            </div>
                        </div>

                        {/* Down Payment */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">
                                    Down Payment ($)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">
                                        $
                                    </span>
                                    <input
                                        type="number"
                                        value={Math.round(downPayment)}
                                        onChange={(e) =>
                                            handleDownPaymentAmountChange(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">
                                    Down Payment (%)
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={Number(
                                            downPaymentPercent.toFixed(1),
                                        )}
                                        onChange={(e) =>
                                            handleDownPaymentPercentChange(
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
                        </div>

                        {/* Interest Rate & Term */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">
                                    Interest Rate
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={otherInput.interestRate}
                                        onChange={(e) =>
                                            setOtherInput({
                                                ...otherInput,
                                                interestRate: Number(
                                                    e.target.value,
                                                ),
                                            })
                                        }
                                        className="w-full pr-8 pl-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                    />
                                    <span className="absolute right-3 top-2.5 text-slate-400 font-bold">
                                        %
                                    </span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">
                                    Loan Term
                                </label>
                                <select
                                    value={otherInput.loanTermYears}
                                    onChange={(e) =>
                                        setOtherInput({
                                            ...otherInput,
                                            loanTermYears: Number(
                                                e.target.value,
                                            ),
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                >
                                    <option value="30">30 Years Fixed</option>
                                    <option value="20">20 Years Fixed</option>
                                    <option value="15">15 Years Fixed</option>
                                    <option value="10">10 Years Fixed</option>
                                </select>
                            </div>
                        </div>

                        {/* Additional Costs */}
                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                Monthly Extra Estimates
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs text-slate-500">
                                        Property Tax (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            type="number"
                                            value={Math.round(
                                                (otherInput.propertyTax || 0) /
                                                    12,
                                            )}
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    propertyTax:
                                                        Number(e.target.value) *
                                                        12,
                                                })
                                            }
                                            className="w-full pl-6 pr-3 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-slate-500">
                                        Insurance (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            type="number"
                                            value={Math.round(
                                                (otherInput.homeInsurance ||
                                                    0) / 12,
                                            )}
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    homeInsurance:
                                                        Number(e.target.value) *
                                                        12,
                                                })
                                            }
                                            className="w-full pl-6 pr-3 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Visualization & Results */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="w-full h-64 md:w-1/2">
                                <ResponsiveContainer width="100%" height="100%">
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
                                        Monthly
                                    </span>
                                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white block">
                                        {formatCurrency(
                                            result.totalMonthlyPayment,
                                        )}
                                    </span>
                                    {/* Spacer to push content down after minimal chart height if needed, but absolute positioning handles centering */}
                                </div>
                                <div className="h-[20px]"></div>
                            </div>

                            <div className="grow space-y-4 w-full md:w-1/2">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Payment Breakdown
                                </h2>
                                <ul className="space-y-3">
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#137fec]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Principal & Interest
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.monthlyPrincipalAndInterest,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#fbbf24]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Property Taxes
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                (input.propertyTax || 0) / 12,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Home Insurance
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                (input.homeInsurance || 0) / 12,
                                            )}
                                        </span>
                                    </li>
                                </ul>
                                <div className="pt-4 grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">
                                            Total Interest
                                        </p>
                                        <p className="text-lg font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.totalInterest,
                                            )}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">
                                            Payoff Date
                                        </p>
                                        <p className="text-lg font-bold text-slate-900 dark:text-white">
                                            {result.amortizationSchedule
                                                .length > 0
                                                ? result.amortizationSchedule[
                                                      result
                                                          .amortizationSchedule
                                                          .length - 1
                                                  ]?.paymentDate.toLocaleDateString(
                                                      "en-US",
                                                      {
                                                          month: "short",
                                                          year: "numeric",
                                                      },
                                                  )
                                                : "-"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Amortization Schedule Preview */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-white">
                                Amortization Schedule Preview
                            </h3>
                            <button className="text-brand text-sm font-semibold flex items-center gap-1 hover:underline">
                                Full Table <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="px-6 py-3">Year</th>
                                        <th className="px-6 py-3 text-right">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Principal
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Remaining Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {result.amortizationSchedule
                                        .slice(0, 5)
                                        .map((payment) => (
                                            <tr key={payment.paymentNumber}>
                                                <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-medium">
                                                    {payment.paymentDate.getFullYear()}{" "}
                                                    (Month{" "}
                                                    {payment.paymentDate.getMonth() +
                                                        1}
                                                    )
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.interestPayload,
                                                    )}
                                                </td>
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.principalPayload,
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
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 flex items-center justify-center gap-2 bg-brand text-white py-3 rounded-lg font-bold hover:bg-brand/90 transition-all shadow-lg shadow-brand/20">
                            <Download className="w-5 h-5" />
                            Download PDF Report
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-brand text-brand py-3 rounded-lg font-bold hover:bg-brand/5 transition-all">
                            <FileText className="w-5 h-5" />
                            Export to CSV
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
