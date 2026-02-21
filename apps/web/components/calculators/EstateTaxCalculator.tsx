"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import {
    calculateEstateTax,
    EstateTaxInput,
    EstateTaxResult,
} from "@workspace/financial-engines";
import { ArrowLeft, Ban, Scale, ShieldCheck } from "lucide-react";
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

function EstateInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: number;
    onChange: (val: number) => void;
}) {
    const id = useId();
    return (
        <div className="space-y-2">
            <label
                htmlFor={id}
                className="text-xs font-bold text-slate-500 uppercase"
            >
                {label}
            </label>
            <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">
                    $
                </span>
                <input
                    id={id}
                    type="number"
                    value={value}
                    onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                    className="w-full pl-7 pr-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold"
                />
            </div>
        </div>
    );
}

export function EstateTaxCalculator() {
    // State for Assets
    const [realEstate, setRealEstate] = useState(2500000);
    const [investments, setInvestments] = useState(2000000);
    const [cashAndSavings, setCashAndSavings] = useState(500000);
    const [vehiclesAndProperty, setVehiclesAndProperty] = useState(100000);
    const [retirementPlans, setRetirementPlans] = useState(1000000);
    const [lifeInsurance, setLifeInsurance] = useState(500000);
    const [otherAssets, setOtherAssets] = useState(0);

    // State for Liabilities & Deductions
    const [debts, setDebts] = useState(250000);
    const [funeralAndAdminExpenses, setFuneralAndAdminExpenses] =
        useState(50000);
    const [charitableDeductions, setCharitableDeductions] = useState(0);
    const [stateEstateTax, setStateEstateTax] = useState(0);
    const [spousalDeduction, setSpousalDeduction] = useState(0);

    // State for Exemptions
    const [lifetimeExemptionUsed, setLifetimeExemptionUsed] = useState(0);
    const [year, setYear] = useState<EstateTaxInput["year"]>("2026");

    const yearId = useId();

    const inputData: EstateTaxInput = useMemo(
        () => ({
            realEstate,
            investments,
            cashAndSavings,
            vehiclesAndProperty,
            retirementPlans,
            lifeInsurance,
            otherAssets,
            debts,
            funeralAndAdminExpenses,
            charitableDeductions,
            stateEstateTax,
            spousalDeduction,
            lifetimeExemptionUsed,
            year,
        }),
        [
            realEstate,
            investments,
            cashAndSavings,
            vehiclesAndProperty,
            retirementPlans,
            lifeInsurance,
            otherAssets,
            debts,
            funeralAndAdminExpenses,
            charitableDeductions,
            stateEstateTax,
            spousalDeduction,
            lifetimeExemptionUsed,
            year,
        ],
    );

    const result: EstateTaxResult = useMemo(
        () => calculateEstateTax(inputData),
        [inputData],
    );

    const chartData = [
        {
            name: "Heirs Inheritance",
            value: result.inheritanceAmount,
            color: "#10b981",
        },
        { name: "Federal Tax", value: result.federalTax, color: "#ef4444" },
        { name: "Deductions", value: result.totalDeductions, color: "#64748b" },
    ];

    const handleClear = () => {
        setRealEstate(0);
        setInvestments(0);
        setCashAndSavings(0);
        setVehiclesAndProperty(0);
        setRetirementPlans(0);
        setLifeInsurance(0);
        setOtherAssets(0);
        setDebts(0);
        setFuneralAndAdminExpenses(0);
        setCharitableDeductions(0);
        setStateEstateTax(0);
        setSpousalDeduction(0);
        setLifetimeExemptionUsed(0);
        setYear("2026");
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
                        <Scale className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Estate Tax Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Estimate your potential Federal Estate Tax liability and
                    determine how much inheritance your heirs will receive.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                        {/* Assets Section */}
                        <div className="space-y-4">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 uppercase tracking-wide">
                                Assets
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                <EstateInput
                                    label="Residence & Real Estate"
                                    value={realEstate}
                                    onChange={setRealEstate}
                                />
                                <EstateInput
                                    label="Stocks, Bonds & Investments"
                                    value={investments}
                                    onChange={setInvestments}
                                />
                                <EstateInput
                                    label="Savings, CDs & Checking"
                                    value={cashAndSavings}
                                    onChange={setCashAndSavings}
                                />
                                <EstateInput
                                    label="Vehicles & Property"
                                    value={vehiclesAndProperty}
                                    onChange={setVehiclesAndProperty}
                                />
                                <EstateInput
                                    label="Retirement Plans"
                                    value={retirementPlans}
                                    onChange={setRetirementPlans}
                                />
                                <EstateInput
                                    label="Life Insurance Benefit"
                                    value={lifeInsurance}
                                    onChange={setLifeInsurance}
                                />
                                <EstateInput
                                    label="Other Assets"
                                    value={otherAssets}
                                    onChange={setOtherAssets}
                                />
                            </div>
                        </div>

                        {/* Liabilities Section */}
                        <div className="space-y-4 pt-6">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 uppercase tracking-wide">
                                Liability, Costs, and Deductibles
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                <EstateInput
                                    label="Debts (Mortgages, Loans, etc)"
                                    value={debts}
                                    onChange={setDebts}
                                />
                                <EstateInput
                                    label="Funeral & Admin Expenses"
                                    value={funeralAndAdminExpenses}
                                    onChange={setFuneralAndAdminExpenses}
                                />
                                <EstateInput
                                    label="Charitable Contributions"
                                    value={charitableDeductions}
                                    onChange={setCharitableDeductions}
                                />
                                <EstateInput
                                    label="State Inheritance/Estate Taxes"
                                    value={stateEstateTax}
                                    onChange={setStateEstateTax}
                                />
                                <EstateInput
                                    label="Spousal Deduction"
                                    value={spousalDeduction}
                                    onChange={setSpousalDeduction}
                                />
                            </div>
                        </div>

                        {/* Lifetime Gifted Amount */}
                        <div className="space-y-4 pt-6">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 uppercase tracking-wide">
                                Lifetime Gifted Amount
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                <EstateInput
                                    label="Total amount gifted tax-free in lifetime"
                                    value={lifetimeExemptionUsed}
                                    onChange={setLifetimeExemptionUsed}
                                />
                                <div className="space-y-2">
                                    <label
                                        htmlFor={yearId}
                                        className="text-xs font-bold text-slate-500 uppercase"
                                    >
                                        Tax Year
                                    </label>
                                    <select
                                        id={yearId}
                                        value={year}
                                        onChange={(e) =>
                                            setYear(
                                                e.target
                                                    .value as EstateTaxInput["year"],
                                            )
                                        }
                                        className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-sm"
                                    >
                                        <option value="2023">2023</option>
                                        <option value="2024">2024</option>
                                        <option value="2025">2025</option>
                                        <option value="2026">2026</option>
                                        <option value="2027">2027</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                onClick={handleClear}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline flex items-center gap-1"
                            >
                                <Ban className="w-3 h-3" /> Clear Inputs
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-7 space-y-8">
                    {/* Summary Card */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-brand text-white rounded-xl p-6 shadow-lg shadow-brand/20 relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="text-brand-100 text-sm font-medium mb-1">
                                    Heirs Inheritance (After Tax)
                                </div>
                                <div className="text-4xl font-extrabold mb-4">
                                    {formatCurrency(result.inheritanceAmount)}
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-400/30">
                                    <div>
                                        <div className="text-xs text-brand-100 opacity-80 uppercase">
                                            Taxable Estate
                                        </div>
                                        <div className="text-lg font-bold">
                                            {formatCurrency(
                                                result.taxableEstate,
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-brand-100 opacity-80 uppercase">
                                            Federal Tax
                                        </div>
                                        <div className="text-lg font-bold">
                                            {formatCurrency(result.federalTax)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tax Efficiency */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-brand/10 shadow-sm flex flex-col justify-center">
                            <h3 className="text-slate-600 font-bold text-sm uppercase mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                Tax Efficiency
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">
                                        Effective Tax Rate
                                    </span>
                                    <span className="font-bold text-slate-900 dark:text-white">
                                        {result.effectiveTaxRate.toFixed(2)}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">
                                        Federal Exemption ({year})
                                    </span>
                                    <span className="font-bold text-slate-900 dark:text-white">
                                        {formatCurrency(
                                            result.federalExemption,
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">
                                        Remaining Exemption
                                    </span>
                                    <span className="font-bold text-emerald-600">
                                        {formatCurrency(
                                            result.remainingExemption,
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 flex flex-col items-center">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider w-full text-left">
                            Asset Distribution
                        </h3>
                        <div className="w-full h-[300px] max-w-[400px]">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={100}
                                        paddingAngle={2}
                                        dataKey="value"
                                        startAngle={90}
                                        endAngle={-270}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value?: number) =>
                                            value !== undefined
                                                ? formatCurrency(value)
                                                : ""
                                        }
                                        contentStyle={{
                                            borderRadius: "8px",
                                            border: "none",
                                            boxShadow:
                                                "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-[-150px] mb-[60px] text-center pointer-events-none">
                            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                {formatCurrency(result.inheritanceAmount)}
                            </div>
                            <div className="text-[10px] text-slate-500 uppercase font-bold">
                                To Heirs
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 mt-8">
                            {chartData.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase"
                                >
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: item.color }}
                                    ></div>
                                    {item.name}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end print:hidden">
                        <PrintButton />
                    </div>
                </div>
            </div>
        </div>
    );
}
