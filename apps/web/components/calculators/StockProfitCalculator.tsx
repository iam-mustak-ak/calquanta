"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateStockProfit,
    StockProfitInput,
} from "@workspace/financial-engines";
import { ArrowLeft, Ban, TrendingDown, TrendingUp } from "@/components/content-icons";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
    }).format(value);
};

export function StockProfitCalculator() {
    const [buyPrice, setBuyPrice] = useState(150);
    const [sellPrice, setSellPrice] = useState(175);
    const [shares, setShares] = useState(100);
    const [buyCommission, setBuyCommission] = useState(0);
    const [sellCommission, setSellCommission] = useState(0);

    const buyPriceId = useId();
    const sellPriceId = useId();
    const sharesId = useId();
    const buyCommId = useId();
    const sellCommId = useId();

    const input: StockProfitInput = useMemo(
        () => ({
            buyPrice,
            sellPrice,
            shares,
            buyCommission,
            sellCommission,
        }),
        [buyPrice, sellPrice, shares, buyCommission, sellCommission],
    );

    const result = useMemo(() => calculateStockProfit(input), [input]);

    const chartData = [
        {
            name: "Investment",
            value: result.totalBuyCost,
            color: "#64748b", // slate-500
        },
        {
            name: "Proceeds",
            value: result.totalSellValue,
            color: result.isProfit ? "#10b981" : "#ef4444", // emerald-500 or red-500
        },
    ];

    const profitColor = result.isProfit ? "text-emerald-600" : "text-red-600";
    const bgProfitColor = result.isProfit ? "bg-emerald-50" : "bg-red-50";
    const borderProfitColor = result.isProfit
        ? "border-emerald-200"
        : "border-red-200";

    const handleClear = () => {
        setBuyPrice(0);
        setSellPrice(0);
        setShares(0);
        setBuyCommission(0);
        setSellCommission(0);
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
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        {result.isProfit ? (
                            <TrendingUp className="w-8 h-8 text-emerald-500" />
                        ) : (
                            <TrendingDown className="w-8 h-8 text-red-500" />
                        )}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Stock Profit Calculator After Commissions
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Calculate your potential profit or loss from buying and
                    selling stocks, including commissions.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor={buyPriceId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Buy Price ($)
                                    </label>
                                    <input
                                        id={buyPriceId}
                                        type="number"
                                        value={buyPrice}
                                        onChange={(e) =>
                                            setBuyPrice(
                                                numberInput(e.target.value),
                                            )
                                        }
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold text-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label
                                        htmlFor={sellPriceId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Sell Price ($)
                                    </label>
                                    <input
                                        id={sellPriceId}
                                        type="number"
                                        value={sellPrice}
                                        onChange={(e) =>
                                            setSellPrice(
                                                numberInput(e.target.value),
                                            )
                                        }
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold text-lg"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor={sharesId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Number of Shares
                                </label>
                                <input
                                    id={sharesId}
                                    type="number"
                                    value={shares}
                                    onChange={(e) =>
                                        setShares(numberInput(e.target.value))
                                    }
                                    className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                                    Commissions (Optional)
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label
                                            htmlFor={buyCommId}
                                            className="text-[10px] font-bold text-slate-500 uppercase"
                                        >
                                            Buy Commission
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2 text-slate-400 font-bold text-xs">
                                                $
                                            </span>
                                            <input
                                                id={buyCommId}
                                                type="number"
                                                value={buyCommission}
                                                onChange={(e) =>
                                                    setBuyCommission(
                                                        numberInput(
                                                            e.target.value,
                                                        ),
                                                    )
                                                }
                                                className="w-full pl-6 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-sm"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label
                                            htmlFor={sellCommId}
                                            className="text-[10px] font-bold text-slate-500 uppercase"
                                        >
                                            Sell Commission
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2 text-slate-400 font-bold text-xs">
                                                $
                                            </span>
                                            <input
                                                id={sellCommId}
                                                type="number"
                                                value={sellCommission}
                                                onChange={(e) =>
                                                    setSellCommission(
                                                        numberInput(
                                                            e.target.value,
                                                        ),
                                                    )
                                                }
                                                className="w-full pl-6 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 flex justify-end">
                                <button
                                    onClick={handleClear}
                                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline flex items-center gap-1"
                                >
                                    <Ban className="w-3 h-3" /> Clear Inputs
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Summary Card */}
                    <div
                        className={`rounded-xl p-6 border ${bgProfitColor} ${borderProfitColor}`}
                    >
                        <h3 className="text-slate-600 font-medium mb-1 text-sm uppercase tracking-wider">
                            Net Profit / Loss
                        </h3>
                        <div
                            className={`text-4xl font-extrabold mb-2 ${profitColor}`}
                        >
                            {result.netProfit >= 0 ? "+" : ""}
                            {formatCurrency(result.netProfit)}
                        </div>
                        <div className="float-right bg-white/50 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                            ROI: {result.roi.toFixed(2)}%
                        </div>
                        <div className="clear-both"></div>
                    </div>
                </div>

                {/* Right Panel: Detailed Metrics & Chart */}
                <div className="lg:col-span-7 space-y-8">
                    {/* Breakdown Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-brand/10 shadow-sm">
                            <span className="text-xs text-slate-500 uppercase font-bold block mb-1">
                                Total Cost
                            </span>
                            <span className="text-xl font-bold text-slate-900 dark:text-white block">
                                {formatCurrency(result.totalBuyCost)}
                            </span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-brand/10 shadow-sm">
                            <span className="text-xs text-slate-500 uppercase font-bold block mb-1">
                                Total Proceeds
                            </span>
                            <span className="text-xl font-bold text-slate-900 dark:text-white block">
                                {formatCurrency(result.totalSellValue)}
                            </span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-brand/10 shadow-sm">
                            <span className="text-xs text-slate-500 uppercase font-bold block mb-1">
                                Break-Even Price
                            </span>
                            <span className="text-xl font-bold text-slate-900 dark:text-white block">
                                {formatCurrency(result.breakEvenPrice)}
                            </span>
                            <span className="text-[10px] text-slate-400">
                                Price needed to cover costs
                            </span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-brand/10 shadow-sm">
                            <span className="text-xs text-slate-500 uppercase font-bold block mb-1">
                                Return on Investment
                            </span>
                            <span
                                className={`text-xl font-bold block ${profitColor}`}
                            >
                                {result.roi.toFixed(2)}%
                            </span>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 h-[320px]">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">
                            Visual Breakdown
                        </h3>
                        <ResponsiveContainer>
                            <BarChart
                                data={chartData}
                                layout="vertical"
                                margin={{
                                    top: 0,
                                    right: 30,
                                    left: 20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    horizontal={false}
                                    stroke="#e2e8f0"
                                />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    width={80}
                                    tick={{ fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    cursor={{ fill: "transparent" }}
                                    contentStyle={{
                                        borderRadius: "8px",
                                        border: "none",
                                        boxShadow:
                                            "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                    }}
                                    formatter={(value?: number) =>
                                        value !== undefined
                                            ? formatCurrency(value)
                                            : ""
                                    }
                                />
                                <Bar
                                    dataKey="value"
                                    barSize={40}
                                    radius={[0, 4, 4, 0]}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.color}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="flex justify-end print:hidden">
                        <PrintButton />
                    </div>
                </div>
            </div>
        </div>
    );
}

const numberInput = (value: string) => {
    if (value === "") return 0;
    return parseFloat(value);
};
