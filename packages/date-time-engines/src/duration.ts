import {
    addMonths,
    addWeeks,
    addYears,
    differenceInDays,
    differenceInMonths,
    differenceInWeeks,
    differenceInYears,
} from "date-fns";

export interface DateDuration {
    years: number;
    months: number;
    weeks: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    totalMonths: number;
}

export function calculateDateDuration(
    startDate: Date,
    endDate: Date,
    includeEndDate: boolean = false,
): DateDuration {
    // Ensure startDate is before endDate
    let start = new Date(startDate);
    let end = new Date(endDate);

    if (start > end) {
        [start, end] = [end, start];
    }

    if (includeEndDate) {
        end.setDate(end.getDate() + 1);
    }

    const totalDays = differenceInDays(end, start);
    const totalWeeks = differenceInWeeks(end, start);
    const totalMonths = differenceInMonths(end, start);

    let tempDate = new Date(start);

    const years = differenceInYears(end, tempDate);
    tempDate = addYears(tempDate, years);

    const months = differenceInMonths(end, tempDate);
    tempDate = addMonths(tempDate, months);

    const weeks = differenceInWeeks(end, tempDate);
    tempDate = addWeeks(tempDate, weeks);

    const days = differenceInDays(end, tempDate);

    return {
        years,
        months,
        weeks,
        days,
        totalDays,
        totalWeeks,
        totalMonths,
    };
}
