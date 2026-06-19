export type PaymentMode = "END" | "BEGIN";

export interface TVMInput {
    n: number; // Number of periods
    iy: number; // Interest rate per year (percentage, e.g., 5.5 for 5.5%)
    pv: number; // Present Value
    pmt: number; // Payment
    fv: number; // Future Value
    mode: PaymentMode;
}

// Result is just the computed number
export type TVMResult = number;

/**
 * Solve for Future Value (FV)
 */
export function calculateFV(
    n: number,
    iy: number,
    pv: number,
    pmt: number,
    mode: PaymentMode = "END",
): number {
    const r = iy / 100;
    const type = mode === "BEGIN" ? 1 : 0;

    if (r === 0) {
        return -(pv + pmt * n);
    }

    const pow = Math.pow(1 + r, n);
    const fv = -(pv * pow + (pmt / r) * (pow - 1) * (1 + r * type));
    return fv;
}

/**
 * Solve for Present Value (PV)
 */
export function calculatePV(
    n: number,
    iy: number,
    pmt: number,
    fv: number,
    mode: PaymentMode = "END",
): number {
    const r = iy / 100;
    const type = mode === "BEGIN" ? 1 : 0;

    if (r === 0) {
        return -(fv + pmt * n);
    }

    const pow = Math.pow(1 + r, n);
    const pv = -(fv / pow + (pmt / r) * (1 - 1 / pow) * (1 + r * type));
    return pv;
}

/**
 * Solve for Payment (PMT)
 */
export function calculatePMT(
    n: number,
    iy: number,
    pv: number,
    fv: number,
    mode: PaymentMode = "END",
): number {
    const r = iy / 100;
    const type = mode === "BEGIN" ? 1 : 0;

    if (r === 0) {
        return -(pv + fv) / n;
    }

    const pow = Math.pow(1 + r, n);
    // Formula derived from TVM equation
    const pmt = -(pv * pow + fv) / (((pow - 1) / r) * (1 + r * type));
    return pmt;
}

/**
 * Solve for Number of Periods (N)
 */
export function calculateN(
    iy: number,
    pv: number,
    pmt: number,
    fv: number,
    mode: PaymentMode = "END",
): number {
    const r = iy / 100;
    const type = mode === "BEGIN" ? 1 : 0;

    if (r === 0) {
        return -(pv + fv) / pmt;
    }

    // Formula derivation:
    // PV * (1+r)^n + PMT * [ (1+r)^n - 1 ] / r = -FV  (Ordinary Annuity)
    // PV * (1+r)^n + (PMT/r)*(1+r)^n - PMT/r = -FV
    // (PV + PMT/r) * (1+r)^n = -FV + PMT/r
    // (1+r)^n = (PMT/r - FV) / (PV + PMT/r)
    // n = ln[ (PMT/r - FV) / (PV + PMT/r) ] / ln(1+r)

    // For Annuity Due (Begin Mode): PMT becomes PMT * (1+r) in the PMT term.
    // Let Z = (PMT / r) * (1 + r * type)
    // PV * (1+r)^n + Z * (1+r)^n - Z = -FV
    // (PV + Z) * (1+r)^n = Z - FV
    // (1+r)^n = (Z - FV) / (PV + Z)

    const z = (pmt / r) * (1 + r * type);
    const numerator = z - fv;
    const denominator = pv + z;

    // If denominator is 0, we can't divide. This happens if PV = -Z.
    // Usually means infinite periods or impossible solution.
    if (Math.abs(denominator) < 1e-9) return NaN;

    const base = numerator / denominator;

    // Check for impossible solutions (taking log of negative or zero)
    if (base <= 0) return NaN;

    const n = Math.log(base) / Math.log(1 + r);
    return n;
}

/**
 * Solve for Interest Rate (I/Y)
 * Uses Newton-Raphson iteration with multiple initial guesses
 */
export function calculateIY(
    n: number,
    pv: number,
    pmt: number,
    fv: number,
    mode: PaymentMode = "END",
): number {
    const type = mode === "BEGIN" ? 1 : 0;
    const maxIterations = 50;
    const tolerance = 1e-7;

    // Try a few initial guesses to improve convergence chances
    // 10%, 1%, 20%, -10%
    const guesses = [0.1, 0.01, 0.2, -0.1];

    for (const startR of guesses) {
        let r = startR;

        for (let i = 0; i < maxIterations; i++) {
            // Avoid singularity at r=0. If r approaches 0, nudge it.
            // But mathematically, if r=0, the formula is strictly linear: PV + PMT*n + FV = 0
            // If PV+PMT*n+FV is approx 0, then r=0 is the answer.
            if (Math.abs(r) < 1e-9) r = 1e-9;

            // Prevent r from being <= -1 (log valid range, and financial sense)
            if (r <= -1) r = -0.99;

            const pow = Math.pow(1 + r, n);
            // f(r) = PV*(1+r)^n + PMT [ ((1+r)^n - 1)/r ] * (1+r*type) + FV
            // We want f(r) = 0

            const pmtTerm = (pmt / r) * (pow - 1) * (1 + r * type);
            const f = pv * pow + pmtTerm + fv;

            // Numerical derivative
            const h = 1e-5;
            let r_h = r + h;
            if (r_h <= -1) r_h = -0.99 + h; // Safety

            const pow_h = Math.pow(1 + r_h, n);
            const pmtTerm_h = (pmt / r_h) * (pow_h - 1) * (1 + r_h * type);
            const f_h = pv * pow_h + pmtTerm_h + fv;

            const df = (f_h - f) / h;

            // If slope is zero, Newton method fails
            if (Math.abs(df) < 1e-9) break;

            const newR = r - f / df;

            if (Math.abs(newR - r) < tolerance) {
                return newR * 100;
            }

            r = newR;
        }
    }

    // Checking for 0% interest case specifically if numerical method failed
    if (Math.abs(pv + pmt * n + fv) < 1e-5) return 0;

    return NaN; // Failed to converge
}
