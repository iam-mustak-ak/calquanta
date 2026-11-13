"use client";

import {
    calculateFV,
    calculateIY,
    calculateN,
    calculatePMT,
    calculatePV,
    PaymentMode,
} from "@workspace/financial-engines";
import { ArrowLeft, Calculator, RotateCcw } from "@/components/content-icons";
import Link from "next/link";
import { useId, useMemo, useState } from "react";

type SolveTarget = "FV" | "PV" | "PMT" | "N" | "IY";

export function FinanceCalculator() {
    // State for all 5 variables
    // We store them as strings to allow empty states and negative signs easily
    const [n, setN] = useState<string>("10");
    const [iy, setIy] = useState<string>("5");
    const [pv, setPv] = useState<string>("-1000"); // Negative for investment
    const [pmt, setPmt] = useState<string>("-100"); // Negative for payment out
    const [fv, setFv] = useState<string>("0");

    // UI State
    const [mode, setMode] = useState<PaymentMode>("END");
    const [activeTab, setActiveTab] = useState<SolveTarget>("FV");
    const { result, error } = useMemo(() => {
        // Parse inputs
        const valN = parseFloat(n);
        const valIy = parseFloat(iy);
        const valPv = parseFloat(pv);
        const valPmt = parseFloat(pmt);
        const valFv = parseFloat(fv);

        try {
            let res = 0;
            let err: string | null = null;

            switch (activeTab) {
                case "FV":
                    if (
                        isNaN(valN) ||
                        isNaN(valIy) ||
                        isNaN(valPv) ||
                        isNaN(valPmt)
                    )
                        return { result: null, error: null };
                    res = calculateFV(valN, valIy, valPv, valPmt, mode);
                    break;
                case "PV":
                    if (
                        isNaN(valN) ||
                        isNaN(valIy) ||
                        isNaN(valPmt) ||
                        isNaN(valFv)
                    )
                        return { result: null, error: null };
                    res = calculatePV(valN, valIy, valPmt, valFv, mode);
                    break;
                case "PMT":
                    if (
                        isNaN(valN) ||
                        isNaN(valIy) ||
                        isNaN(valPv) ||
                        isNaN(valFv)
                    )
                        return { result: null, error: null };
                    res = calculatePMT(valN, valIy, valPv, valFv, mode);
                    break;
                case "N":
                    if (
                        isNaN(valIy) ||
                        isNaN(valPv) ||
                        isNaN(valPmt) ||
                        isNaN(valFv)
                    )
                        return { result: null, error: null };
                    res = calculateN(valIy, valPv, valPmt, valFv, mode);
                    break;
                case "IY":
                    if (
                        isNaN(valN) ||
                        isNaN(valPv) ||
                        isNaN(valPmt) ||
                        isNaN(valFv)
                    )
                        return { result: null, error: null };
                    // IY calculation is iterative and might be slow or fail
                    res = calculateIY(valN, valPv, valPmt, valFv, mode);
                    break;
            }

            if (isNaN(res) || !isFinite(res)) {
                // If calculation failed, check if it's likely due to signs
                const isSignError = checkSignConvention(valPv, valPmt, valFv);

                if (isSignError) {
                    err =
                        "Sign Convention Error: PV, PMT, and FV cannot all be the same sign (one must be inflow, one outflow).";
                } else {
                    err = "Calculation failed (No Solution). Check inputs.";
                }
                return { result: null, error: err };
            } else {
                return { result: res, error: null };
            }
        } catch {
            return {
                result: null,
                error: "An error occurred during calculation. Ensure values are valid.",
            };
        }
    }, [n, iy, pv, pmt, fv, mode, activeTab]);

    // Helper to check if signs are potentially problematic (e.g. all positive)
    // Only a heuristic; some complex scenarios exist.
    // Standard rule: PV and FV usually have opposite signs if no PMT.
    // If PMT exists, PV and PMT signs depend on loan vs savings context.
    // A simple check: If PV, PMT, FV are all > 0 or all < 0, it's likely an error (unless one is 0).
    const checkSignConvention = (pv: number, pmt: number, fv: number) => {
        const positives = [pv, pmt, fv].filter((v) => v > 0).length;
        const negatives = [pv, pmt, fv].filter((v) => v < 0).length;
        const nonZeros = [pv, pmt, fv].filter((v) => v !== 0).length;

        // If we have multiple non-zero values and they are ALL positive or ALL negative, it's a problem.
        if (nonZeros > 1) {
            if (positives === nonZeros || negatives === nonZeros) {
                return true;
            }
        }
        return false;
    };

    const handleClear = () => {
        setN("0");
        setIy("0");
        setPv("0");
        setPmt("0");
        setFv("0");
    };

    const tabs: { id: SolveTarget; label: string }[] = [
        { id: "FV", label: "FV (Future Value)" },
        { id: "PV", label: "PV (Present Value)" },
        { id: "PMT", label: "PMT (Payment)" },
        { id: "N", label: "N (Periods)" },
        { id: "IY", label: "I/Y (Interest %)" },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <Calculator className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Time Value of Money Calculator
                    </h1>
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Standard Time Value of Money (TVM) calculator. Calculate FV,
                    PV, PMT, N, or I/Y. Note: Maintain sign consistency (Cash
                    Out = Negative, Cash In = Positive) for accurate results.
                </p>
            </header>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-4 text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
                                activeTab === tab.id
                                    ? "bg-brand/5 text-brand border-b-2 border-brand"
                                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Inputs */}
                        <div className="space-y-4">
                            {activeTab !== "N" && (
                                <InputField
                                    label="Number of Periods (N)"
                                    value={n}
                                    onChange={setN}
                                />
                            )}
                            {activeTab !== "IY" && (
                                <InputField
                                    label="Interest Rate per Year (I/Y %)"
                                    value={iy}
                                    onChange={setIy}
                                    placeholder="e.g. 5.5"
                                />
                            )}
                            {activeTab !== "PV" && (
                                <InputField
                                    label="Present Value (PV)"
                                    value={pv}
                                    onChange={setPv}
                                    hint="Initial investment (negative) or loan amount (positive)"
                                />
                            )}
                            {activeTab !== "PMT" && (
                                <InputField
                                    label="Periodic Payment (PMT)"
                                    value={pmt}
                                    onChange={setPmt}
                                    hint="Payment made (negative) or received (positive)"
                                />
                            )}
                            {activeTab !== "FV" && (
                                <InputField
                                    label="Future Value (FV)"
                                    value={fv}
                                    onChange={setFv}
                                    hint="Value at end of periods"
                                />
                            )}

                            <div className="pt-4 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">
                                        Mode:
                                    </label>
                                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                        <button
                                            onClick={() => setMode("END")}
                                            className={`px-3 py-1 text-xs font-bold rounded ${
                                                mode === "END"
                                                    ? "bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white"
                                                    : "text-slate-500"
                                            }`}
                                        >
                                            End
                                        </button>
                                        <button
                                            onClick={() => setMode("BEGIN")}
                                            className={`px-3 py-1 text-xs font-bold rounded ${
                                                mode === "BEGIN"
                                                    ? "bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white"
                                                    : "text-slate-500"
                                            }`}
                                        >
                                            Begin
                                        </button>
                                    </div>
                                </div>
                                <button
                                    onClick={handleClear}
                                    className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline flex items-center gap-1"
                                >
                                    <RotateCcw className="w-3 h-3" /> Clear
                                    Inputs
                                </button>
                            </div>
                        </div>

                        {/* Result */}
                        <div className="flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-bold text-slate-500 uppercase mb-4">
                                Result:{" "}
                                {tabs.find((t) => t.id === activeTab)?.label}
                            </h2>
                            {error ? (
                                <div className="text-red-500 text-center text-sm font-medium">
                                    {error}
                                </div>
                            ) : result !== null ? (
                                <div className="text-center animate-in fade-in zoom-in duration-300">
                                    <span className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-brand to-brand-600">
                                        {activeTab === "IY" || activeTab === "N"
                                            ? result.toLocaleString("en-US", {
                                                  maximumFractionDigits: 4,
                                              })
                                            : new Intl.NumberFormat("en-US", {
                                                  style: "currency",
                                                  currency: "USD",
                                              }).format(result)}
                                        {activeTab === "IY" && "%"}
                                    </span>
                                    {activeTab === "N" && (
                                        <span className="text-sm font-bold text-slate-400 ml-1">
                                            Periods
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <div className="text-slate-400 text-sm italic">
                                    Enter values to calculate...
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function InputField({
    label,
    value,
    onChange,
    placeholder,
    hint,
}: {
    label: string;
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    hint?: string;
}) {
    const id = useId();
    return (
        <div className="space-y-1">
            <label
                htmlFor={id}
                className="text-xs font-bold text-slate-500 uppercase"
            >
                {label}
            </label>
            <input
                id={id}
                type="number"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3 py-2 bg-bg-light dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded focus:ring-2 focus:ring-brand focus:border-transparent text-slate-900 dark:text-white outline-none font-bold"
            />
            {hint && <div className="text-[10px] text-slate-400">{hint}</div>}
        </div>
    );
}
