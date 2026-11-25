"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    ArrowRight,
    RotateCcw,
} from "@/components/content-icons";
import { solveKinematics } from "@workspace/physics-engines";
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
        <div className="cq-tool">
            <ToolHeader
                title="Velocity and Kinematics Calculator"
                intro="Solve linear motion physics problems. Enter any 3 known variables to instantly calculate the remaining values using standard kinematic equations."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="cq-tool-panel">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-cq-text">
                            Variables (SI strictly: m, s)
                        </h2>
                        <button
                            onClick={handleClear}
                            className="text-sm text-cq-text-muted hover:text-brand flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="velocity-initial-velocity-v-m-s" className="block text-sm font-semibold text-cq-text mb-1.5">
                                Initial Velocity (v₀) - m/s
                            </label>
                            <input
 id="velocity-initial-velocity-v-m-s"
                                type="number"
                                value={initialVelocity}
                                onChange={(e) =>
                                    setInitialVelocity(e.target.value)
                                }
                                placeholder="e.g., 0"
                                className="cq-tool-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="velocity-final-velocity-v-m-s" className="block text-sm font-semibold text-cq-text mb-1.5">
                                Final Velocity (v) - m/s
                            </label>
                            <input
 id="velocity-final-velocity-v-m-s"
                                type="number"
                                value={finalVelocity}
                                onChange={(e) =>
                                    setFinalVelocity(e.target.value)
                                }
                                placeholder="e.g., 25.5"
                                className="cq-tool-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="velocity-acceleration-a-m-s" className="block text-sm font-semibold text-cq-text mb-1.5">
                                Acceleration (a) - m/s²
                            </label>
                            <input
 id="velocity-acceleration-a-m-s"
                                type="number"
                                value={acceleration}
                                onChange={(e) =>
                                    setAcceleration(e.target.value)
                                }
                                placeholder="e.g., 9.8"
                                className="cq-tool-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="velocity-time-t-seconds" className="block text-sm font-semibold text-cq-text mb-1.5">
                                Time (t) - seconds
                            </label>
                            <input
 id="velocity-time-t-seconds"
                                type="number"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder="e.g., 5"
                                className="cq-tool-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="velocity-displacement-d-meters" className="block text-sm font-semibold text-cq-text mb-1.5">
                                Displacement (d) - meters
                            </label>
                            <input
 id="velocity-displacement-d-meters"
                                type="number"
                                value={displacement}
                                onChange={(e) =>
                                    setDisplacement(e.target.value)
                                }
                                placeholder="e.g., 100"
                                className="cq-tool-input"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="cq-tool-result flex flex-col justify-center min-h-100">
                    <h2 className="text-xl font-bold text-cq-text-muted border-b border-cq-blue/15 pb-4 mb-6">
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
                                <div className="mt-6 pt-6 border-t border-cq-blue/15">
                                    <h3 className="text-sm font-semibold text-cq-text-muted uppercase tracking-wider mb-3">
                                        Equations Utilized
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {result.equationsUsed.map((eq, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-cq-bg rounded-lg text-sm font-mono tracking-tight"
                                            >
                                                {eq}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-12 px-4">
                            <ArrowRight className="w-12 h-12 mx-auto mb-4 opacity-50 text-cq-text-muted" />
                            <p className="text-lg">
                                Enter exactly{" "}
                                <span className="font-bold text-cq-navy">3</span>{" "}
                                known physical parameters to calculate the
                                remaining values.
                            </p>
                            <p className="text-sm mt-2 font-medium">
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
