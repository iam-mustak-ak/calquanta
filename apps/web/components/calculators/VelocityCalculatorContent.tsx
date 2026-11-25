"use client";

import { Activity, BookOpen, Calculator, Move } from "@/components/content-icons";

export function VelocityCalculatorContent() {
    return (
        <article className="cq-prose max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -slate">
            <h2 className="cq-heading mb-4 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-brand" />
                The Complete Guide to Kinematic Velocity
            </h2>

            <p className="text-xl text-cq-text-muted leading-relaxed mb-8">
                Motion is defined by five critical variables: Initial Velocity,
                Final Velocity, Acceleration, Time, and Displacement. Master
                these kinematic equations to solve physics problems with ease.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                <div className="space-y-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-cq-md flex items-center justify-center mb-6">
                        <Move className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        What is Velocity?
                    </h3>
                    <p className="text-cq-text-muted">
                        Unlike speed, which is simply a magnitude (how fast),
                        velocity is a <strong>vector quantity</strong>. It
                        determines both the <em>rate</em> of motion and the{" "}
                        <em>direction</em>. In pure 1D kinematics, positive and
                        negative values represent oppositions in direction.
                    </p>
                </div>

                <div className="space-y-8">
                    <div className="w-12 h-12 bg-emerald-100 rounded-cq-md flex items-center justify-center mb-6">
                        <Activity className="w-6 h-6 text-emerald-700" />
                    </div>
                    <h3 className="cq-subheading mb-3">
                        Constant Acceleration
                    </h3>
                    <p className="text-cq-text-muted">
                        The &quot;Big Four&quot; kinematic equations rely on the
                        assumption that acceleration (the rate at which velocity
                        changes) is <strong>constant</strong>. For example,
                        freely falling objects universally accelerate downward
                        at 9.8 m/s².
                    </p>
                </div>
            </div>

            <h3 className="cq-subheading mb-3 mt-12">
                The Big Four Equations
            </h3>

            <p>
                To solve a kinematic equation, you must know at least 3 of the 5
                variables. The calculator automatically selects the proper
                mathematical formula based on the data you provide.
            </p>

            <div className="cq-callout my-8 font-mono text-sm md:text-base space-y-4">
                <div className="flex items-center gap-4">
                    <span className="font-bold text-brand w-20">
                        Equation 1:
                    </span>
                    <span className="text-cq-text">
                        v = v₀ + at
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-brand w-20">
                        Equation 2:
                    </span>
                    <span className="text-cq-text">
                        d = v₀t + ½at²
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-brand w-20">
                        Equation 3:
                    </span>
                    <span className="text-cq-text">
                        v² = v₀² + 2ad
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-brand w-20">
                        Equation 4:
                    </span>
                    <span className="text-cq-text">
                        d = ½(v + v₀)t
                    </span>
                </div>
            </div>

            <h3 className="cq-subheading mb-3 mt-12">
                Real World Applications
            </h3>
            <ul className="space-y-4 mb-12">
                <li className="flex gap-3">
                    <Calculator className="w-6 h-6 text-brand shrink-0" />
                    <span>
                        <strong>Automotive Braking:</strong> Calculate the exact
                        stopping distance (displacement) required when a car
                        brakes heavily from an initial traveling velocity.
                    </span>
                </li>
                <li className="flex gap-3">
                    <Calculator className="w-6 h-6 text-brand shrink-0" />
                    <span>
                        <strong>Ballistics & Trajectory:</strong> Determine how
                        high a projectile will travel and its final velocity on
                        impact by factoring in the gravitational constant.
                    </span>
                </li>
                <li className="flex gap-3">
                    <Calculator className="w-6 h-6 text-brand shrink-0" />
                    <span>
                        <strong>Rocketry & Aeronautics:</strong> Compute orbital
                        insertion velocities and thrust acceleration over time
                        to map flight paths.
                    </span>
                </li>
            </ul>

            <div className="cq-callout-accent text-center my-12">
                <h4 className="text-xl font-bold text-cq-text mb-4">
                    Notes on Sign Convention
                </h4>
                <p className="text-cq-text-muted mb-0">
                    Always be rigorous with your positive and negative signs. If
                    a car is moving forward (Positive Velocity) but is braking
                    (slowing down), its acceleration value must be entered as a{" "}
                    <strong>Negative Number</strong>.
                </p>
            </div>
        </article>
    );
}
