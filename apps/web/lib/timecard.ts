export interface Shift {
    start: string; // "HH:MM"
    end: string;
    breakMinutes: number;
}

function toMinutes(time: string): number | null {
    const match = /^(\d{1,2}):(\d{2})$/.exec(time);
    if (!match) return null;
    const h = Number(match[1]);
    const m = Number(match[2]);
    return h < 24 && m < 60 ? h * 60 + m : null;
}

/** Worked minutes for one shift. An end time earlier than the start is treated as an overnight shift. */
export function shiftMinutes({ start, end, breakMinutes }: Shift): number | null {
    const s = toMinutes(start);
    const e = toMinutes(end);
    if (s === null || e === null) return null;
    const span = e > s ? e - s : e < s ? e + 1440 - s : 0;
    return Math.max(0, span - Math.max(0, breakMinutes));
}

export function formatHm(minutes: number) {
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return `${h}:${String(m).padStart(2, "0")}`;
}

export interface TimecardTotals {
    totalMinutes: number;
    regularMinutes: number;
    overtimeMinutes: number;
    regularPay: number;
    overtimePay: number;
    totalPay: number;
}

/** Weekly totals with overtime after `overtimeAfterHours` (US FLSA default: 40 hours a week). */
export function timecardTotals(shifts: Shift[], rate: number, overtimeAfterHours = 40, overtimeMultiplier = 1.5): TimecardTotals {
    const totalMinutes = shifts.reduce((sum, shift) => sum + (shiftMinutes(shift) ?? 0), 0);
    const threshold = overtimeAfterHours * 60;
    const regularMinutes = Math.min(totalMinutes, threshold);
    const overtimeMinutes = Math.max(0, totalMinutes - threshold);
    const regularPay = (regularMinutes / 60) * rate;
    const overtimePay = (overtimeMinutes / 60) * rate * overtimeMultiplier;
    return { totalMinutes, regularMinutes, overtimeMinutes, regularPay, overtimePay, totalPay: regularPay + overtimePay };
}
