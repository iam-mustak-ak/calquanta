export type KinematicUnit = "m" | "m/s" | "m/s²" | "s"; // Simplified base units for physics (SI)
export type VelocityUnit = "m/s" | "km/h" | "mph";
export type KinematicDistanceUnit = "m" | "km" | "miles";
export type KinematicTimeUnit = "s" | "hours" | "minutes";

// SI Unit Conversions
const VELOCITY_TO_MPS: Record<VelocityUnit, number> = {
    "m/s": 1,
    "km/h": 1 / 3.6,
    mph: 0.44704,
};

const DISTANCE_TO_M: Record<KinematicDistanceUnit, number> = {
    m: 1,
    km: 1000,
    miles: 1609.34,
};

const TIME_TO_S: Record<KinematicTimeUnit, number> = {
    s: 1,
    minutes: 60,
    hours: 3600,
};

export interface KinematicsInput {
    initialVelocity?: number; // v0
    finalVelocity?: number; // v
    acceleration?: number; // a
    time?: number; // t
    displacement?: number; // d
}

export interface KinematicsResult {
    initialVelocity: number | null;
    finalVelocity: number | null;
    acceleration: number | null;
    time: number | null;
    displacement: number | null;
    equationsUsed: string[];
}

export function solveKinematics(input: KinematicsInput): KinematicsResult {
    // We need exactly 3 knowns to solve for the other 2.
    // Let's create a copy of the input.
    let { initialVelocity, finalVelocity, acceleration, time, displacement } =
        input;

    // Validate we have at least 3
    const knownsCount = [
        initialVelocity,
        finalVelocity,
        acceleration,
        time,
        displacement,
    ].filter((v) => v !== undefined && v !== null).length;

    let equationsUsed: string[] = [];

    if (knownsCount < 3) {
        throw new Error(
            "Velocity calculator requires at least 3 known variables.",
        );
    }

    let iterations = 0;
    while (
        (initialVelocity === undefined ||
            finalVelocity === undefined ||
            acceleration === undefined ||
            time === undefined ||
            displacement === undefined) &&
        iterations < 5
    ) {
        iterations++;

        // 1. v = v0 + at
        if (
            finalVelocity === undefined &&
            initialVelocity !== undefined &&
            acceleration !== undefined &&
            time !== undefined
        ) {
            finalVelocity = initialVelocity + acceleration * time;
            equationsUsed.push("v = v₀ + at");
        } else if (
            initialVelocity === undefined &&
            finalVelocity !== undefined &&
            acceleration !== undefined &&
            time !== undefined
        ) {
            initialVelocity = finalVelocity - acceleration * time;
            equationsUsed.push("v₀ = v - at");
        } else if (
            acceleration === undefined &&
            initialVelocity !== undefined &&
            finalVelocity !== undefined &&
            time !== undefined &&
            time !== 0
        ) {
            acceleration = (finalVelocity - initialVelocity) / time;
            equationsUsed.push("a = (v - v₀) / t");
        } else if (
            time === undefined &&
            initialVelocity !== undefined &&
            finalVelocity !== undefined &&
            acceleration !== undefined &&
            acceleration !== 0
        ) {
            time = (finalVelocity - initialVelocity) / acceleration;
            equationsUsed.push("t = (v - v₀) / a");
        }

        // 2. d = v0*t + 0.5*a*t^2
        else if (
            displacement === undefined &&
            initialVelocity !== undefined &&
            acceleration !== undefined &&
            time !== undefined
        ) {
            displacement =
                initialVelocity * time + 0.5 * acceleration * time * time;
            equationsUsed.push("d = v₀t + ½at²");
        } else if (
            initialVelocity === undefined &&
            displacement !== undefined &&
            acceleration !== undefined &&
            time !== undefined &&
            time !== 0
        ) {
            initialVelocity =
                (displacement - 0.5 * acceleration * time * time) / time;
            equationsUsed.push("v₀ = (d - ½at²) / t");
        } else if (
            acceleration === undefined &&
            displacement !== undefined &&
            initialVelocity !== undefined &&
            time !== undefined &&
            time !== 0
        ) {
            acceleration =
                (2 * (displacement - initialVelocity * time)) / (time * time);
            equationsUsed.push("a = 2(d - v₀t) / t²");
        }

        // 3. v^2 = v0^2 + 2ad
        else if (
            finalVelocity === undefined &&
            initialVelocity !== undefined &&
            acceleration !== undefined &&
            displacement !== undefined
        ) {
            const v2 =
                initialVelocity * initialVelocity +
                2 * acceleration * displacement;
            if (v2 >= 0) {
                finalVelocity = Math.sqrt(v2); // Defaulting to positive root for simplicity in basic kinematics
                equationsUsed.push("v² = v₀² + 2ad");
            }
        } else if (
            initialVelocity === undefined &&
            finalVelocity !== undefined &&
            acceleration !== undefined &&
            displacement !== undefined
        ) {
            const v02 =
                finalVelocity * finalVelocity - 2 * acceleration * displacement;
            if (v02 >= 0) {
                initialVelocity = Math.sqrt(v02);
                equationsUsed.push("v₀² = v² - 2ad");
            }
        } else if (
            acceleration === undefined &&
            finalVelocity !== undefined &&
            initialVelocity !== undefined &&
            displacement !== undefined &&
            displacement !== 0
        ) {
            acceleration =
                (finalVelocity * finalVelocity -
                    initialVelocity * initialVelocity) /
                (2 * displacement);
            equationsUsed.push("a = (v² - v₀²) / 2d");
        } else if (
            displacement === undefined &&
            finalVelocity !== undefined &&
            initialVelocity !== undefined &&
            acceleration !== undefined &&
            acceleration !== 0
        ) {
            displacement =
                (finalVelocity * finalVelocity -
                    initialVelocity * initialVelocity) /
                (2 * acceleration);
            equationsUsed.push("d = (v² - v₀²) / 2a");
        }

        // 4. d = (v + v0)/2 * t
        else if (
            displacement === undefined &&
            initialVelocity !== undefined &&
            finalVelocity !== undefined &&
            time !== undefined
        ) {
            displacement = ((initialVelocity + finalVelocity) / 2) * time;
            equationsUsed.push("d = ½(v + v₀)t");
        } else if (
            time === undefined &&
            displacement !== undefined &&
            initialVelocity !== undefined &&
            finalVelocity !== undefined &&
            initialVelocity + finalVelocity !== 0
        ) {
            time = (2 * displacement) / (initialVelocity + finalVelocity);
            equationsUsed.push("t = 2d / (v + v₀)");
        }
    }

    return {
        initialVelocity: initialVelocity ?? null,
        finalVelocity: finalVelocity ?? null,
        acceleration: acceleration ?? null,
        time: time ?? null,
        displacement: displacement ?? null,
        equationsUsed: [...new Set(equationsUsed)], // Unique equations
    };
}
