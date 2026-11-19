"use client";

import {
    Activity,
    ArrowLeft,
    ArrowRight,
    RotateCcw,
} from "@/components/content-icons";
import { solveKinematics } from "@workspace/physics-engines";
import Link from "next/link";
import { useMemo, useState } from "react";

export function VelocityCalculator() {
    const [initialVelocity, setInitialVelocity] = useState<string>("");
    const [finalVelocity, setFinalVelocity] = useState<string>("");
    const [acceleration, setAcceleration] = useState<string>("");
    const [time, setTime] = useState<string>("");
    const [displacement, setDisplacement] = useState<string>("");

    const result = useMemo(() => {
        const v0 = initialVelocity ? parseFloat(initialVelocity) : undefined;
        const v = finalVelocity ? parseFloat(finalVelocity) : undefined;
        const a = acceleration ? parseFloat(acceleration) : undefined;
        const t = time ? parseFloat(time) : undefined;
        const d = displacement ? parseFloat(displacement) : undefined;

        const knowns = [v0, v, a, t, d].filter(
            (val) => val !== undefined && !isNaN(val),
        );

        if (knowns.length >= 3) {
            try {
                return solveKinematics({
                    initialVelocity: isNaN(v0 as number) ? undefined : v0,
                    finalVelocity: isNaN(v as number) ? undefined : v,
                    acceleration: isNaN(a as number) ? undefined : a,
                    time: isNaN(t as number) ? undefined : t,
                    displacement: isNaN(d as number) ? undefined : d,
                });
            } catch {
                return null;
            }
        }
        return null;
    }, [initialVelocity, finalVelocity, acceleration, time, displacement]);

    const handleClear = () => {
        setInitialVelocity("");
        setFinalVelocity("");
        setAcceleration("");
        setTime("");
        setDisplacement("");
    };

    const isCalculated = (val: string) => val === "";

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                    <div className="p-3 bg-brand/10 rounded-xl">
                        <Activity className="w-8 h-8 text-brand" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                        Velocity and Kinematics Calculator
                    </h1>
                </div>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Solve linear motion physics problems. Enter any 3 known
                    variables to instantly calculate the remaining values using
                    standard kinematic equations.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white dark:bg-[#0b131e] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800/60 p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Variables (SI strictly: m, s)
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-slate-500 hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                Initial Velocity (v₀) - m/s
                            </label>
                            <input
                                type="number"
                                value={initialVelocity}
                                onChange={(e) =>
                                    setInitialVelocity(e.target.value)
                                }
                                placeholder="e.g., 0"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                Final Velocity (v) - m/s
                            </label>
                            <input
                                type="number"
                                value={finalVelocity}
                                onChange={(e) =>
                                    setFinalVelocity(e.target.value)
                                }
                                placeholder="e.g., 25.5"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                Acceleration (a) - m/s²
                            </label>
                            <input
                                type="number"
                                value={acceleration}
                                onChange={(e) =>
                                    setAcceleration(e.target.value)
                                }
                                placeholder="e.g., 9.8"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                Time (t) - seconds
                            </label>
                            <input
                                type="number"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder="e.g., 5"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                Displacement (d) - meters
                            </label>
                            <input
                                type="number"
                                value={displacement}
                                onChange={(e) =>
                                    setDisplacement(e.target.value)
                                }
                                placeholder="e.g., 100"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand focus:border-brand transition-shadow text-slate-900 dark:text-white"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="bg-brand text-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col justify-center min-h-100">
                    <h2 className="text-xl font-bold text-brand-100 border-b border-brand-400/30 pb-4 mb-6">
                        Calculation Results
                    </h2>

                    {result ? (
                        <div className="space-y-6">
                            <ul className="space-y-4">
                                <ResultRow
                                    label="Initial Velocity (v₀)"
                                    value={result.initialVelocity}
                                    unit="m/s"
                                    calculated={isCalculated(initialVelocity)}
                                />
                                <ResultRow
                                    label="Final Velocity (v)"
                                    value={result.finalVelocity}
                                    unit="m/s"
                                    calculated={isCalculated(finalVelocity)}
                                />
                                <ResultRow
                                    label="Acceleration (a)"
                                    value={result.acceleration}
                                    unit="m/s²"
                                    calculated={isCalculated(acceleration)}
                                />
                                <ResultRow
                                    label="Time (t)"
                                    value={result.time}
                                    unit="s"
                                    calculated={isCalculated(time)}
                                />
                                <ResultRow
                                    label="Displacement (d)"
                                    value={result.displacement}
                                    unit="m"
                                    calculated={isCalculated(displacement)}
                                />
                            </ul>

                            {result.equationsUsed.length > 0 && (
                                <div className="mt-6 pt-6 border-t border-brand-400/30">
                                    <h3 className="text-sm font-semibold text-brand-200 uppercase tracking-wider mb-3">
                                        Equations Utilized
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {result.equationsUsed.map((eq, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-white/10 rounded-lg text-sm font-mono tracking-tight"
                                            >
                                                {eq}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-12 px-4 opacity-70">
                            <ArrowRight className="w-12 h-12 mx-auto mb-4 opacity-50 text-brand-200" />
                            <p className="text-lg">
                                Enter exactly{" "}
                                <span className="font-bold text-white">3</span>{" "}
                                known physical parameters to calculate the
                                remaining values.
                            </p>
                            <p className="text-sm mt-2 font-medium opacity-80">
                                Powered by standard kinematic equations.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function ResultRow({
    label,
    value,
    unit,
    calculated,
}: {
    label: string;
    value: number | null | undefined;
    unit: string;
    calculated: boolean;
}) {
    if (value === null || value === undefined) return null;

    const formatted = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 4,
    }).format(value);

    return (
        <li className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/10">
            <span className="text-brand-100 text-sm font-medium">{label}</span>
            <div className="flex items-center gap-2">
                {calculated && (
                    <span className="text-[10px] uppercase font-bold text-brand-200 bg-brand-400/20 px-2 py-0.5 rounded-full">
                        Calculated
                    </span>
                )}
                <span className="font-mono text-xl font-bold tracking-tight">
                    {formatted}
                </span>
                <span className="text-brand-200 font-medium text-sm">
                    {unit}
                </span>
            </div>
        </li>
    );
}
