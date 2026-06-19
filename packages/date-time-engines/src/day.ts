import { format, getDayOfYear, isLeapYear } from "date-fns";

export interface DayOfWeekResult {
    date: Date;
    dayOfWeek: string;
    dayOfWeekNumber: number; // 0 (Sun) - 6 (Sat)
    dayOfYear: number;
    weekOfYear: number;
    isLeapYear: boolean;
    daysRemainingInYear: number;
    formatted: string;
}

export function calculateDayOfWeek(dateString: string): DayOfWeekResult {
    const parts = dateString.split("-").map(Number);
    const year = parts[0] ?? 0;
    const month = parts[1] ?? 1;
    const day = parts[2] ?? 1;
    const targetDate = new Date(year, month - 1, day);

    // Using date-fns for robust calendar measurements
    const dayOfWeekStr = format(targetDate, "EEEE");
    const dayOfWeekNum = targetDate.getDay();
    const dayOfYearNum = getDayOfYear(targetDate);
    const leapYear = isLeapYear(targetDate);

    // Calculate week of year (simple approach: day of year / 7)
    // For ISO week number, date-fns `getISOWeek` could be used, but
    // a basic mathematical week of year is often sufficient.
    const weekOfYearNum = Math.ceil(dayOfYearNum / 7);

    const totalDaysInYear = leapYear ? 366 : 365;
    const daysRemaining = totalDaysInYear - dayOfYearNum;

    return {
        date: targetDate,
        dayOfWeek: dayOfWeekStr,
        dayOfWeekNumber: dayOfWeekNum,
        dayOfYear: dayOfYearNum,
        weekOfYear: weekOfYearNum,
        isLeapYear: leapYear,
        daysRemainingInYear: daysRemaining,
        formatted: format(targetDate, "PPPP"), // e.g., Wednesday, January 1st, 2025
    };
}
