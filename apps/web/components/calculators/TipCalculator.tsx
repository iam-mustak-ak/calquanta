"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import { DollarSign, RefreshCw, Users, Utensils } from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Tip and Bill Split Calculator"
                intro="Calculate the tip amount and split the bill among any number of people instantly."
                actions={<button type="button" onClick={handleReset} className="cq-tool-action"><RefreshCw className="w-4 h-4" /> Reset</button>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Input Panel */}
                <div className="cq-tool-panel lg:col-span-5 space-y-7">
                    {/* Bill Amount */}
                    <div className="space-y-2">
                        <label htmlFor="bill-amount" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                            <Utensils className="w-4 h-4 text-brand" /> Bill Amount
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-3.5 text-cq-text-muted font-bold text-lg">$</span>
                            <input
                                id="bill-amount"
                                type="number"
                                value={billAmount}
                                onChange={(e) => setBillAmount(e.target.value)}
                                className="cq-tool-input pl-8 pr-4"
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>

                    {/* Tip Percentage */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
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
                                            : "bg-slate-100 text-cq-text-muted hover:bg-brand/10 hover:text-brand"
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
                                className={`cq-tool-input pr-10 ${
                                    isCustom ? "border-cq-blue" : ""
                                }`}
                                placeholder="Custom tip %"
                                min="0"
                                max="100"
                            />
                            <span className="absolute right-3 top-3.5 text-cq-text-muted font-bold text-sm">%</span>
                        </div>
                    </div>

                    {/* Number of People */}
                    <div className="space-y-2">
                        <label htmlFor="num-people" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                            <Users className="w-4 h-4 text-brand" /> Number of People
                        </label>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() =>
                                    setNumPeople((p) => String(Math.max(1, (parseInt(p) || 1) - 1)))
                                }
                                className="w-11 h-11 rounded-lg bg-slate-100 text-cq-text font-bold text-xl hover:bg-brand hover:text-white transition-all"
                            >
                                −
                            </button>
                            <input
                                id="num-people"
                                type="number"
                                value={numPeople}
                                onChange={(e) => setNumPeople(e.target.value)}
                                className="cq-tool-input flex-1 text-center"
                                min="1"
                            />
                            <button
                                onClick={() =>
                                    setNumPeople((p) => String((parseInt(p) || 1) + 1))
                                }
                                className="w-11 h-11 rounded-lg bg-slate-100 text-cq-text font-bold text-xl hover:bg-brand hover:text-white transition-all"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Per-person highlight */}
                    <div className="cq-tool-result">
                        <p className="text-cq-text-muted text-sm font-bold uppercase tracking-widest mb-1">
                            {parseInt(numPeople) > 1 ? `Each Person Pays` : `Total to Pay`}
                        </p>
                        <p className="text-6xl font-black mb-1">
                            ${fmt(result.totalPerPerson)}
                        </p>
                        {parseInt(numPeople) > 1 && (
                            <p className="text-sm">
                                Includes tip of ${fmt(result.tipPerPerson)} per person
                            </p>
                        )}
                    </div>

                    {/* Breakdown Cards */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="cq-tool-tile">
                            <p className="text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-2">
                                Bill Amount
                            </p>
                            <p className="text-2xl font-black text-cq-text">
                                ${fmt(parseFloat(billAmount) || 0)}
                            </p>
                        </div>
                        <div className="cq-tool-tile">
                            <p className="text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-2">
                                Tip ({result.tip}%)
                            </p>
                            <p className="text-2xl font-black text-cq-text">
                                ${fmt(result.tipAmount)}
                            </p>
                        </div>
                        <div className="cq-tool-tile">
                            <p className="text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-2">
                                Total Bill
                            </p>
                            <p className="text-2xl font-black text-cq-text">
                                ${fmt(result.totalAmount)}
                            </p>
                        </div>
                        <div className="cq-tool-tile">
                            <p className="text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-2">
                                Tip Per Person
                            </p>
                            <p className="text-2xl font-black text-cq-text">
                                ${fmt(result.tipPerPerson)}
                            </p>
                        </div>
                    </div>

                    {/* Quick tip guide */}
                    <div className="cq-tool-panel">
                        <h3 className="text-sm font-bold text-cq-text-muted uppercase tracking-widest mb-4">
                            Tip Guide — What does each % mean?
                        </h3>
                        <div className="space-y-2">
                            {[
                                { pct: "10%", label: "Below Average", color: "bg-slate-200" },
                                { pct: "15%", label: "Standard / Acceptable", color: "bg-yellow-100" },
                                { pct: "18%", label: "Good Service", color: "bg-green-100" },
                                { pct: "20%", label: "Excellent Service", color: "bg-brand/10" },
                                { pct: "25%+", label: "Outstanding / Exceptional", color: "bg-purple-100" },
                            ].map((g) => (
                                <div key={g.pct} className={`flex items-center justify-between px-4 py-2.5 rounded-lg ${g.color}`}>
                                    <span className="font-black text-sm text-cq-text">{g.pct}</span>
                                    <span className="text-sm text-cq-text-muted">{g.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
