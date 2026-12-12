// Weighted and points-based grade averages, letter grades, and military (24-hour) time.

// ---------------------------------------------------------------- grades

export interface WeightedItem {
    /** Score as a percentage (0–100+). */
    grade: number;
    /** Weight in percent of the course, or any relative weight. */
    weight: number;
}

export interface PointsItem {
    earned: number;
    possible: number;
}

/** Σ(grade × weight) ÷ Σweight — the current grade over the weight graded so far. */
export function weightedAverage(items: WeightedItem[]): { average: number; totalWeight: number } | null {
    const valid = items.filter((i) => Number.isFinite(i.grade) && Number.isFinite(i.weight) && i.weight > 0);
    const totalWeight = valid.reduce((s, i) => s + i.weight, 0);
    if (totalWeight <= 0) return null;
    const average = valid.reduce((s, i) => s + i.grade * i.weight, 0) / totalWeight;
    return { average, totalWeight };
}

/** Σearned ÷ Σpossible × 100. */
export function pointsAverage(items: PointsItem[]): { average: number; earned: number; possible: number } | null {
    const valid = items.filter((i) => Number.isFinite(i.earned) && Number.isFinite(i.possible) && i.possible > 0);
    const earned = valid.reduce((s, i) => s + i.earned, 0);
    const possible = valid.reduce((s, i) => s + i.possible, 0);
    if (possible <= 0) return null;
    return { average: (earned / possible) * 100, earned, possible };
}

/** Common US plus/minus scale. Schools vary; the calculator states this assumption. */
export const LETTER_SCALE: { letter: string; min: number; gpa: number }[] = [
    { letter: "A+", min: 97, gpa: 4.0 },
    { letter: "A", min: 93, gpa: 4.0 },
    { letter: "A−", min: 90, gpa: 3.7 },
    { letter: "B+", min: 87, gpa: 3.3 },
    { letter: "B", min: 83, gpa: 3.0 },
    { letter: "B−", min: 80, gpa: 2.7 },
    { letter: "C+", min: 77, gpa: 2.3 },
    { letter: "C", min: 73, gpa: 2.0 },
    { letter: "C−", min: 70, gpa: 1.7 },
    { letter: "D+", min: 67, gpa: 1.3 },
    { letter: "D", min: 63, gpa: 1.0 },
    { letter: "D−", min: 60, gpa: 0.7 },
    { letter: "F", min: -Infinity, gpa: 0 },
];

export function letterGrade(percent: number) {
    return LETTER_SCALE.find((l) => percent >= l.min)!;
}

// ---------------------------------------------------------------- military time

export interface ClockTime {
    hours: number; // 0–23
    minutes: number; // 0–59
}

/** Parse 24-hour input: "1730", "17:30", "0730", "730", "7:30", "2400" (= midnight, end of day). */
export function parse24(input: string): ClockTime | null {
    const s = input.trim().replace(/\s*(hrs?|hours)$/i, "");
    const m = s.match(/^(\d{1,2}):?(\d{2})$/);
    if (!m) return null;
    const hours = Number(m[1]);
    const minutes = Number(m[2]);
    if (hours === 24 && minutes === 0) return { hours: 0, minutes: 0 };
    if (hours > 23 || minutes > 59) return null;
    return { hours, minutes };
}

/** Parse 12-hour input: "5:30 PM", "5 pm", "12:15am", "11:59 p.m.". */
export function parse12(input: string): ClockTime | null {
    const s = input.trim().toLowerCase().replace(/\./g, "");
    const m = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/);
    if (!m) return null;
    const h = Number(m[1]);
    const minutes = Number(m[2] ?? 0);
    if (h < 1 || h > 12 || minutes > 59) return null;
    const hours = (h % 12) + (m[3] === "pm" ? 12 : 0);
    return { hours, minutes };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function format24(t: ClockTime) {
    return `${pad(t.hours)}${pad(t.minutes)}`;
}

export function format12(t: ClockTime) {
    const h = t.hours % 12 === 0 ? 12 : t.hours % 12;
    return `${h}:${pad(t.minutes)} ${t.hours < 12 ? "AM" : "PM"}`;
}

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];
const words = (n: number) => (n < 20 ? ONES[n]! : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ""}`);

/** How the time is usually spoken, e.g. 0730 → "zero seven thirty hours", 1700 → "seventeen hundred hours". */
export function spoken24(t: ClockTime) {
    const hour = t.hours < 10 ? `zero ${ONES[t.hours]}` : words(t.hours);
    if (t.minutes === 0) return `${t.hours === 0 ? "zero" : hour} hundred hours`;
    const minute = t.minutes < 10 ? `zero ${ONES[t.minutes]}` : words(t.minutes);
    return `${hour} ${minute} hours`;
}
