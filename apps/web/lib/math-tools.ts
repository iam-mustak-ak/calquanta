// Fraction arithmetic and descriptive statistics.

// ---------------------------------------------------------------- fractions

export interface Fraction {
    n: number; // numerator (carries the sign)
    d: number; // denominator, always > 0
}

export function gcd(a: number, b: number): number {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a || 1;
}

export function simplify(f: Fraction): Fraction {
    if (f.d === 0) throw new Error("Denominator cannot be zero");
    const g = gcd(f.n, f.d);
    const sign = f.d < 0 ? -1 : 1;
    return { n: (sign * f.n) / g, d: (sign * f.d) / g };
}

/**
 * Parse "3/4", "-3/4", "1 1/2", "-2 3/8", "5" or "0.75" into a fraction.
 * Returns null for anything else (including a zero denominator).
 */
export function parseFraction(input: string): Fraction | null {
    const s = input.trim().replace(/\s+/g, " ");
    let m = s.match(/^(-)?(\d+) (\d+)\/(\d+)$/);
    if (m) {
        const d = Number(m[4]);
        if (d === 0) return null;
        const n = Number(m[2]) * d + Number(m[3]);
        return simplify({ n: m[1] ? -n : n, d });
    }
    m = s.match(/^(-?\d+)\/(-?\d+)$/);
    if (m) {
        const d = Number(m[2]);
        return d === 0 ? null : simplify({ n: Number(m[1]), d });
    }
    m = s.match(/^-?\d*\.?\d+$/);
    if (m) {
        const decimals = (s.split(".")[1] ?? "").length;
        if (decimals > 9) return null;
        const d = 10 ** decimals;
        return simplify({ n: Math.round(Number(s) * d), d });
    }
    return null;
}

export type FractionOp = "+" | "-" | "×" | "÷";

export interface FractionResult {
    result: Fraction;
    /** Unsimplified result before reducing, for showing the work. */
    raw: Fraction;
    steps: string[];
}

export const formatFraction = (f: Fraction) => (f.d === 1 ? `${f.n}` : `${f.n}/${f.d}`);

/** Mixed-number form, e.g. 7/4 → "1 3/4". */
export function toMixed(f: Fraction): string {
    if (f.d === 1 || Math.abs(f.n) < f.d) return formatFraction(f);
    const whole = Math.trunc(f.n / f.d);
    const rem = Math.abs(f.n % f.d);
    return rem === 0 ? `${whole}` : `${whole} ${rem}/${f.d}`;
}

export function fractionOp(a: Fraction, op: FractionOp, b: Fraction): FractionResult | null {
    const fa = formatFraction(a);
    const fb = formatFraction(b);
    let raw: Fraction;
    const steps: string[] = [];
    switch (op) {
        case "+":
        case "-": {
            const lcd = (a.d / gcd(a.d, b.d)) * b.d;
            const an = a.n * (lcd / a.d);
            const bn = b.n * (lcd / b.d);
            raw = { n: op === "+" ? an + bn : an - bn, d: lcd };
            steps.push(`Common denominator: LCD(${a.d}, ${b.d}) = ${lcd}`);
            steps.push(`${fa} = ${an}/${lcd} and ${fb} = ${bn}/${lcd}`);
            steps.push(`${an}/${lcd} ${op} ${bn}/${lcd} = ${raw.n}/${lcd}`);
            break;
        }
        case "×":
            raw = { n: a.n * b.n, d: a.d * b.d };
            steps.push(`Multiply numerators and denominators: (${a.n} × ${b.n}) / (${a.d} × ${b.d}) = ${raw.n}/${raw.d}`);
            break;
        case "÷":
            if (b.n === 0) return null;
            raw = simplifySign({ n: a.n * b.d, d: a.d * b.n });
            steps.push(`Multiply by the reciprocal: ${fa} × ${b.d}/${b.n}`);
            steps.push(`(${a.n} × ${b.d}) / (${a.d} × ${b.n}) = ${raw.n}/${raw.d}`);
            break;
    }
    const result = simplify(raw);
    if (result.n !== raw.n || result.d !== raw.d) {
        steps.push(`Simplify by dividing by ${gcd(raw.n, raw.d)}: ${formatFraction(result)}`);
    }
    return { result, raw, steps };
}

function simplifySign(f: Fraction): Fraction {
    return f.d < 0 ? { n: -f.n, d: -f.d } : f;
}

// ---------------------------------------------------------------- statistics

/** Numbers separated by commas, spaces, semicolons or new lines. Returns null if any token is invalid. */
export function parseNumbers(input: string): number[] | null {
    const tokens = input.split(/[\s,;]+/).filter(Boolean);
    const values = tokens.map(Number);
    return values.every(Number.isFinite) ? values : null;
}

export interface Stats {
    count: number;
    sum: number;
    mean: number;
    median: number;
    modes: number[];
    min: number;
    max: number;
    range: number;
    /** Sum of squared deviations from the mean. */
    sumSquares: number;
    populationVariance: number;
    populationSd: number;
    sampleVariance: number | null;
    sampleSd: number | null;
    /** Standard error of the mean, s ÷ √n. */
    standardError: number | null;
}

export function describe(values: number[]): Stats | null {
    const n = values.length;
    if (n === 0) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const sum = values.reduce((s, x) => s + x, 0);
    const mean = sum / n;
    const median = n % 2 ? sorted[(n - 1) / 2]! : (sorted[n / 2 - 1]! + sorted[n / 2]!) / 2;
    const counts = new Map<number, number>();
    for (const x of values) counts.set(x, (counts.get(x) ?? 0) + 1);
    const top = Math.max(...counts.values());
    const modes = top > 1 ? [...counts].filter(([, c]) => c === top).map(([x]) => x).sort((a, b) => a - b) : [];
    const sumSquares = values.reduce((s, x) => s + (x - mean) ** 2, 0);
    const sampleVariance = n > 1 ? sumSquares / (n - 1) : null;
    const sampleSd = sampleVariance === null ? null : Math.sqrt(sampleVariance);
    return {
        count: n,
        sum,
        mean,
        median,
        modes,
        min: sorted[0]!,
        max: sorted[n - 1]!,
        range: sorted[n - 1]! - sorted[0]!,
        sumSquares,
        populationVariance: sumSquares / n,
        populationSd: Math.sqrt(sumSquares / n),
        sampleVariance,
        sampleSd,
        standardError: sampleSd === null ? null : sampleSd / Math.sqrt(n),
    };
}
