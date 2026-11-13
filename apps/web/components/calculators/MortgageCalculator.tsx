"use client";

import { PrintButton } from "@/components/tools/PrintButton";
import { exportToCSV, exportToPDF } from "@/lib/exports";
import {
    AmortizationPayment,
    calculateMortgage,
    MortgageInput,
} from "@workspace/financial-engines";
import { ArrowLeft, ChevronRight, Download, FileText, X } from "@/components/content-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, useEffect } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { statesData } from "@/data/states";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value);
};

export function MortgageCalculator({ initialStateSlug }: { initialStateSlug?: string } = {}) {
    const router = useRouter();

    const activeState = initialStateSlug
        ? statesData.find((s) => s.slug === initialStateSlug)
        : undefined;

    // Use state-specific defaults if activeState is found, otherwise national defaults.
    const initialPrice = activeState ? activeState.avgHomePrice : 540000;
    const initialTax = activeState ? Math.round(activeState.avgHomePrice * (activeState.taxRate / 100)) : 4500;
    const initialInsurance = activeState ? activeState.avgInsurance : 1440;

    const [homePrice, setHomePrice] = useState(initialPrice);
    const [downPayment, setDownPayment] = useState(Math.round(initialPrice * 0.20));
    const [downPaymentPercent, setDownPaymentPercent] = useState(20);

    const [otherInput, setOtherInput] = useState<
        Omit<MortgageInput, "loanAmount" | "startDate">
    >({
        interestRate: 6.5,
        loanTermYears: 30,
        propertyTax: initialTax, // Annual
        homeInsurance: initialInsurance, // Annual
        pmi: 0,
        hoaFees: 0,
        otherCosts: 0,
        propertyTaxIncreaseRate: 0,
        homeInsuranceIncreaseRate: 0,
        hoaFeeIncreaseRate: 0,
        otherCostsIncreaseRate: 0,
    });

    useEffect(() => {
        const defaultPrice = activeState ? activeState.avgHomePrice : 540000;
        const defaultTax = activeState ? Math.round(activeState.avgHomePrice * (activeState.taxRate / 100)) : 4500;
        const defaultIns = activeState ? activeState.avgInsurance : 1440;

        setHomePrice(defaultPrice);
        setDownPayment(Math.round(defaultPrice * 0.20));
        setDownPaymentPercent(20);
        setOtherInput((prev) => ({
            ...prev,
            propertyTax: defaultTax,
            homeInsurance: defaultIns,
        }));
    }, [initialStateSlug, activeState]);

    const homePriceId = useId();
    const downPaymentAmountId = useId();
    const downPaymentPercentId = useId();
    const interestRateId = useId();
    const loanTermId = useId();
    const propertyTaxId = useId();
    const homeInsuranceId = useId();
    const pmiId = useId();
    const hoaId = useId();
    const otherCostsId = useId();
    const taxIncId = useId();
    const insuranceIncId = useId();
    const hoaIncId = useId();
    const otherIncId = useId();

    const [isFullTableOpen, setIsFullTableOpen] = useState(false);

    // Calculate full input object
    const input: MortgageInput = {
        ...otherInput,
        loanAmount: homePrice - downPayment,
        startDate: new Date(), // Pass current date explicitly
    };

    // Calculate result synchronously (or memoized)
    const result = calculateMortgage(input);

    const handleHomePriceChange = (value: number) => {
        setHomePrice(value);
        // If down payment exceeds home price, cap it.
        if (downPayment > value) {
            setDownPayment(value);
            setDownPaymentPercent(100);
        } else {
            // Recalculate percent based on new home price
            const percent = (downPayment / value) * 100;
            setDownPaymentPercent(percent);
        }

        // Dynamically adjust property tax based on state's rate
        const currentTaxRate = activeState ? activeState.taxRate : 0.833333; // 4500 / 540000 * 100
        const newPropertyTax = Math.round(value * (currentTaxRate / 100));
        setOtherInput((prev) => ({
            ...prev,
            propertyTax: newPropertyTax,
        }));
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
            value: result.monthlyPropertyTax,
            color: "#fbbf24",
        },
        {
            name: "Home Insurance",
            value: result.monthlyHomeInsurance,
            color: "#10b981",
        },
        {
            name: "PMI",
            value: result.monthlyPMI,
            color: "#f43f5e",
        },
        {
            name: "HOA Fees",
            value: result.monthlyHOA,
            color: "#8b5cf6",
        },
        {
            name: "Other Costs",
            value: result.monthlyOtherCosts,
            color: "#f97316",
        },
    ];

    const handleExportCSV = () => {
        const headers = [
            "Payment #",
            "Date",
            "Interest",
            "Principal",
            "Balance",
            "Total Payment",
        ];

        exportToCSV(
            "amortization-schedule.csv",
            headers,
            result.amortizationSchedule,
            (payment: AmortizationPayment) => [
                payment.paymentNumber,
                payment.paymentDate.toLocaleDateString(),
                payment.interestPayload,
                payment.principalPayload,
                payment.remainingBalance,
                payment.totalPayment,
            ],
        );
    };

    const handleDownloadPDF = () => {
        const headers = ["#", "Date", "Interest", "Principal", "Balance"];

        const summary = [
            { label: "Home Price", value: formatCurrency(homePrice) },
            { label: "Loan Amount", value: formatCurrency(input.loanAmount) },
            { label: "Interest Rate", value: `${input.interestRate}%` },
            {
                label: "Monthly Payment",
                value: formatCurrency(result.totalMonthlyPayment),
            },
        ];

        exportToPDF(
            "mortgage-report.pdf",
            "Mortgage Amortization Schedule",
            headers,
            result.amortizationSchedule,
            (payment: AmortizationPayment) => [
                payment.paymentNumber.toString(),
                payment.paymentDate.toLocaleDateString(),
                formatCurrency(payment.interestPayload),
                formatCurrency(payment.principalPayload),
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
                    {activeState ? `${activeState.name} Mortgage Calculator` : "Mortgage Calculator with Taxes and Insurance"}
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    {activeState
                        ? `Estimate your monthly mortgage payments in ${activeState.name} with editable home-price, tax, insurance, and interest-rate assumptions.`
                        : "Estimate your monthly mortgage payments using your home price, down payment, interest rate, taxes, and insurance."}
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                    <div className="space-y-6">
                        {/* State Selection */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                                Select Location (State)
                            </label>
                            <select
                                value={activeState ? activeState.slug : ""}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (val) {
                                        router.push(`/tools/mortgage-calculator/${val}`);
                                    } else {
                                        router.push(`/tools/mortgage-calculator`);
                                    }
                                }}
                                className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border-none rounded focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none"
                            >
                                <option value="">National Average</option>
                                {statesData.map((s) => (
                                    <option key={s.slug} value={s.slug}>
                                        {s.name} ({s.abbreviation})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Home Price */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label
                                    htmlFor={homePriceId}
                                    className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                                >
                                    Home Price
                                </label>

                                <div className="relative w-40">
                                    <span className="absolute left-3 top-2.5 text-brand font-extrabold text-sm">
                                        $
                                    </span>
                                    <input
                                        id={homePriceId}
                                        type="number"
                                        value={homePrice}
                                        onChange={(e) =>
                                            handleHomePriceChange(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="w-full pl-6 pr-3 py-2 text-right text-xl font-extrabold text-brand bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-brand rounded transition-colors outline-none"
                                    />
                                </div>
                            </div>
                            <input
                                type="range"
                                aria-label="Home Price Slider"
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
                                <label
                                    htmlFor={downPaymentAmountId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Down Payment ($)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold">
                                        $
                                    </span>
                                    <input
                                        id={downPaymentAmountId}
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
                                <label
                                    htmlFor={downPaymentPercentId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Down Payment (%)
                                </label>
                                <div className="relative">
                                    <input
                                        id={downPaymentPercentId}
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
                                <label
                                    htmlFor={loanTermId}
                                    className="text-xs font-bold text-slate-500 uppercase"
                                >
                                    Loan Term
                                </label>
                                <select
                                    id={loanTermId}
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
                                    <label
                                        htmlFor={propertyTaxId}
                                        className="text-xs text-slate-500"
                                    >
                                        Property Tax (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            id={propertyTaxId}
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
                                    <label
                                        htmlFor={homeInsuranceId}
                                        className="text-xs text-slate-500"
                                    >
                                        Insurance (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            id={homeInsuranceId}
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

                        {/* Optional Costs & Increases */}
                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                Variable Costs & Increases (Optional)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label
                                        htmlFor={pmiId}
                                        className="text-xs text-slate-500"
                                    >
                                        PMI (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            id={pmiId}
                                            type="number"
                                            value={otherInput.pmi}
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    pmi: Number(e.target.value),
                                                })
                                            }
                                            className="w-full pl-6 pr-3 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={hoaId}
                                        className="text-xs text-slate-500"
                                    >
                                        HOA Fee (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            id={hoaId}
                                            type="number"
                                            value={otherInput.hoaFees}
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    hoaFees: Number(
                                                        e.target.value,
                                                    ),
                                                })
                                            }
                                            className="w-full pl-6 pr-3 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={otherCostsId}
                                        className="text-xs text-slate-500"
                                    >
                                        Other Costs (Monthly)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-slate-400">
                                            $
                                        </span>
                                        <input
                                            id={otherCostsId}
                                            type="number"
                                            value={otherInput.otherCosts}
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    otherCosts: Number(
                                                        e.target.value,
                                                    ),
                                                })
                                            }
                                            className="w-full pl-6 pr-3 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={taxIncId}
                                        className="text-xs text-slate-500"
                                    >
                                        Tax Increase (%/Year)
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={taxIncId}
                                            type="number"
                                            step="0.1"
                                            value={
                                                otherInput.propertyTaxIncreaseRate
                                            }
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    propertyTaxIncreaseRate:
                                                        Number(e.target.value),
                                                })
                                            }
                                            className="w-full pl-3 pr-6 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                        <span className="absolute right-3 top-2.5 text-slate-400">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={insuranceIncId}
                                        className="text-xs text-slate-500"
                                    >
                                        Insurance Inc. (%/Year)
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={insuranceIncId}
                                            type="number"
                                            step="0.1"
                                            value={
                                                otherInput.homeInsuranceIncreaseRate
                                            }
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    homeInsuranceIncreaseRate:
                                                        Number(e.target.value),
                                                })
                                            }
                                            className="w-full pl-3 pr-6 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                        <span className="absolute right-3 top-2.5 text-slate-400">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={hoaIncId}
                                        className="text-xs text-slate-500"
                                    >
                                        HOA Increase (%/Year)
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={hoaIncId}
                                            type="number"
                                            step="0.1"
                                            value={
                                                otherInput.hoaFeeIncreaseRate
                                            }
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    hoaFeeIncreaseRate: Number(
                                                        e.target.value,
                                                    ),
                                                })
                                            }
                                            className="w-full pl-3 pr-6 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                        <span className="absolute right-3 top-2.5 text-slate-400">
                                            %
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label
                                        htmlFor={otherIncId}
                                        className="text-xs text-slate-500"
                                    >
                                        Other Inc. (%/Year)
                                    </label>
                                    <div className="relative">
                                        <input
                                            id={otherIncId}
                                            type="number"
                                            step="0.1"
                                            value={
                                                otherInput.otherCostsIncreaseRate
                                            }
                                            onChange={(e) =>
                                                setOtherInput({
                                                    ...otherInput,
                                                    otherCostsIncreaseRate:
                                                        Number(e.target.value),
                                                })
                                            }
                                            className="w-full pl-3 pr-6 py-1.5 bg-bg-light dark:bg-slate-800 border-none rounded text-sm text-slate-900 dark:text-white outline-none"
                                        />
                                        <span className="absolute right-3 top-2.5 text-slate-400">
                                            %
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-2 flex justify-end">
                                <button
                                    onClick={() => {
                                        setHomePrice(0);
                                        setDownPayment(0);
                                        setDownPaymentPercent(0);
                                        setOtherInput({
                                            interestRate: 0,
                                            loanTermYears: 30,
                                            propertyTax: 0,
                                            homeInsurance: 0,
                                            pmi: 0,
                                            hoaFees: 0,
                                            otherCosts: 0,
                                            propertyTaxIncreaseRate: 0,
                                            homeInsuranceIncreaseRate: 0,
                                            hoaFeeIncreaseRate: 0,
                                            otherCostsIncreaseRate: 0,
                                        });
                                    }}
                                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline"
                                >
                                    Clear Inputs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Visualization & Results */}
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
                                                Property Tax
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.monthlyPropertyTax,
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
                                                result.monthlyHomeInsurance,
                                            )}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#f43f5e]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                PMI
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(result.monthlyPMI)}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#8b5cf6]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                HOA Fees
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(result.monthlyHOA)}
                                        </span>
                                    </li>
                                    <li className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#f97316]"></div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                                Other Costs
                                            </span>
                                        </div>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {formatCurrency(
                                                result.monthlyOtherCosts,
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
                    <div className="flex flex-col sm:flex-row gap-4 print:hidden">
                        <button
                            onClick={handleDownloadPDF}
                            className="flex-1 flex items-center justify-center gap-2 bg-brand text-white py-3 px-4 rounded-lg font-bold hover:bg-brand/90 transition-all shadow-lg shadow-brand/20 cursor-pointer"
                        >
                            <Download className="w-5 h-5" />
                            Download PDF Report
                        </button>
                        <button
                            onClick={handleExportCSV}
                            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-brand text-brand py-3 rounded-lg font-bold hover:bg-brand/5 transition-all cursor-pointer"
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
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col">
                        <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                Full Amortization Schedule
                            </h2>
                            <button
                                onClick={() => setIsFullTableOpen(false)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        <div className="overflow-auto flex-1 p-6">
                            <table className="w-full text-left text-sm">
                                <thead className="sticky top-0 bg-white dark:bg-slate-900 text-slate-500 uppercase text-[10px] font-bold shadow-sm">
                                    <tr>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3 text-right">
                                            Interest
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Principal
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Total Payment
                                        </th>
                                        <th className="px-6 py-3 text-right">
                                            Remaining Balance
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
                                                    {payment.paymentDate.toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "short",
                                                            year: "numeric",
                                                        },
                                                    )}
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
                                                <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">
                                                    {formatCurrency(
                                                        payment.totalPayment,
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

                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                            <button
                                onClick={handleDownloadPDF}
                                className="px-4 py-2 bg-brand text-white rounded-lg text-sm font-bold hover:bg-brand/90 transition-colors"
                            >
                                Download PDF
                            </button>
                            <button
                                onClick={handleExportCSV}
                                className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            >
                                Export CSV
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
