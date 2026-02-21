import { add, sub } from "date-fns";

export interface DateShiftInput {
    years: number;
    months: number;
    weeks: number;
    days: number;
}

export function shiftDate(
    startDate: Date,
    duration: DateShiftInput,
    operation: "add" | "subtract",
): Date {
    const shiftFn = operation === "add" ? add : sub;

    return shiftFn(startDate, {
        years: duration.years,
        months: duration.months,
        weeks: duration.weeks,
        days: duration.days,
    });
}
