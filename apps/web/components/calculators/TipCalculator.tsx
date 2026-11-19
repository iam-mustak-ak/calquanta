"use client";

import { ArrowLeft, DollarSign, RefreshCw, Users, Utensils } from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

const QUICK_TIPS = [10, 15, 18, 20, 25];

export function TipCalculator() {
    const [billAmount, setBillAmount] = useState<string>("85.00");
    const [tipPercent, setTipPercent] = useState<number>(18);
    const [customTip, setCustomTip] = useState<string>("");
    const [numPeople, setNumPeople] = useState<string>("2");
    const [isCustom, setIsCustom] = useState(false);

    const effectiveTip = isCustom ? parseFloat(customTip) || 0 : tipPercent;

    const result = useMemo(() => {
        const bill = Math.max(0, parseFloat(billAmount) || 0);
        const people = Math.max(1, parseInt(numPeople) || 1);
        const tip = Math.max(0, effectiveTip);

        const tipAmount = (bill * tip) / 100;
        const totalAmount = bill + tipAmount;
        const tipPerPerson = tipAmount / people;
        const totalPerPerson = totalAmount / people;

        return { tipAmount, totalAmount, tipPerPerson, totalPerPerson, tip };
    }, [billAmount, effectiveTip, numPeople]);

    const handleQuickTip = (pct: number) => {
        setTipPercent(pct);
        setIsCustom(false);
        setCustomTip("");
    };

    const handleCustomTip = (val: string) => {
        setCustomTip(val);
        setIsCustom(true);
    };

    const handleReset = () => {
        setBillAmount("85.00");
        setTipPercent(18);
        setCustomTip("");
        setIsCustom(false);
        setNumPeople("2");
    };

    const fmt = (n: number) =>
        n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                            Tip and Bill Split Calculator
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Calculate the tip amount and split the bill among any number of people instantly.
                        </p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-500 hover:text-brand border border-slate-200 dark:border-slate-700 rounded-lg hover:border-brand transition-all print:hidden"
                    >
                        <RefreshCw className="w-4 h-4" /> Reset
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Input Panel */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-7">
                    {/* Bill Amount */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                            <Utensils className="w-4 h-4 text-brand" /> Bill Amount
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-3.5 text-slate-400 font-bold text-lg">$</span>
                            <input
                                id="bill-amount"
                                type="number"
                                value={billAmount}
                                onChange={(e) => setBillAmount(e.target.value)}
                                className="w-full pl-8 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold"
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>

                    {/* Tip Percentage */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                            <DollarSign className="w-4 h-4 text-brand" /> Tip Percentage
                        </label>
                        <div role="group" aria-label="Tip percentage presets" className="grid grid-cols-5 gap-2">
                            {QUICK_TIPS.map((pct) => (
                                <button
                                    key={pct}
                                    type="button"
                                    aria-pressed={!isCustom && tipPercent === pct}
                                    onClick={() => handleQuickTip(pct)}
                                    className={`py-2.5 rounded-lg text-sm font-bold transition-all ${
                                        !isCustom && tipPercent === pct
                                            ? "bg-brand text-white shadow-lg shadow-brand/25"
                                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand/10 hover:text-brand"
                                    }`}
                                >
                                    {pct}%
                                </button>
                            ))}
                        </div>
                        <p role="status" className="rounded-lg bg-brand/10 px-3 py-2 text-sm font-semibold lg:hidden">
                            {parseInt(numPeople) > 1 ? "Each person pays" : "Total to pay"}{" "}
                            <strong>${fmt(result.totalPerPerson)}</strong>
                        </p>
                        <div className="relative">
                            <input
                                id="custom-tip"
                                aria-label="Custom tip percentage"
                                type="number"
                                value={customTip}
                                onChange={(e) => handleCustomTip(e.target.value)}
                                onFocus={() => setIsCustom(true)}
                                className={`w-full pl-4 pr-10 py-3 bg-slate-50 dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold border-2 transition-all ${
                                    isCustom ? "border-brand" : "border-transparent"
                                }`}
                                placeholder="Custom tip %"
                                min="0"
                                max="100"
                            />
                            <span className="absolute right-3 top-3.5 text-slate-400 font-bold text-sm">%</span>
                        </div>
                    </div>

                    {/* Number of People */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                            <Users className="w-4 h-4 text-brand" /> Number of People
                        </label>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() =>
                                    setNumPeople((p) => String(Math.max(1, (parseInt(p) || 1) - 1)))
                                }
                                className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-bold text-xl hover:bg-brand hover:text-white transition-all"
                            >
                                −
                            </button>
                            <input
                                id="num-people"
                                type="number"
                                value={numPeople}
                                onChange={(e) => setNumPeople(e.target.value)}
                                className="flex-1 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none text-lg font-bold text-center"
                                min="1"
                            />
                            <button
                                onClick={() =>
                                    setNumPeople((p) => String((parseInt(p) || 1) + 1))
                                }
                                className="w-11 h-11 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-bold text-xl hover:bg-brand hover:text-white transition-all"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Per-person highlight */}
                    <div className="bg-brand rounded-2xl p-8 text-white shadow-xl shadow-brand/30">
                        <p className="text-brand-100 text-sm font-bold uppercase tracking-widest mb-1 opacity-80">
                            {parseInt(numPeople) > 1 ? `Each Person Pays` : `Total to Pay`}
                        </p>
                        <p className="text-6xl font-black mb-1">
                            ${fmt(result.totalPerPerson)}
                        </p>
                        {parseInt(numPeople) > 1 && (
                            <p className="text-sm opacity-75">
                                Includes tip of ${fmt(result.tipPerPerson)} per person
                            </p>
                        )}
                    </div>

                    {/* Breakdown Cards */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Bill Amount
                            </p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                ${fmt(parseFloat(billAmount) || 0)}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Tip ({result.tip}%)
                            </p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                ${fmt(result.tipAmount)}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Total Bill
                            </p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                ${fmt(result.totalAmount)}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Tip Per Person
                            </p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                ${fmt(result.tipPerPerson)}
                            </p>
                        </div>
                    </div>

                    {/* Quick tip guide */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-6 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
                            Tip Guide — What does each % mean?
                        </h3>
                        <div className="space-y-2">
                            {[
                                { pct: "10%", label: "Below Average", color: "bg-slate-200 dark:bg-slate-700" },
                                { pct: "15%", label: "Standard / Acceptable", color: "bg-yellow-100 dark:bg-yellow-900/30" },
                                { pct: "18%", label: "Good Service", color: "bg-green-100 dark:bg-green-900/30" },
                                { pct: "20%", label: "Excellent Service", color: "bg-brand/10" },
                                { pct: "25%+", label: "Outstanding / Exceptional", color: "bg-purple-100 dark:bg-purple-900/30" },
                            ].map((g) => (
                                <div key={g.pct} className={`flex items-center justify-between px-4 py-2.5 rounded-lg ${g.color}`}>
                                    <span className="font-black text-sm text-slate-700 dark:text-slate-200">{g.pct}</span>
                                    <span className="text-sm text-slate-500 dark:text-slate-400">{g.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
