const DAY_MS = 86_400_000;
const MIN_DATE = "0001-01-01";
const MAX_DATE = "9999-12-31";

export const US_HOLIDAY_MIN_DATE = "2021-01-01";
export const US_HOLIDAY_MAX_DATE = "2099-12-31";

export interface ExcludedHoliday {
    date: string;
    name: string;
}

function parseDay(date: string): number {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
    const timestamp = Date.parse(`${date}T00:00:00Z`);
    if (!Number.isFinite(timestamp)) return NaN;
    const day = timestamp / DAY_MS;
    return formatDay(day) === date ? day : NaN;
}

function formatDay(day: number): string {
    return new Date(day * DAY_MS).toISOString().slice(0, 10);
}

function weekday(day: number): number {
    // Unix day zero was Thursday. Normalize the remainder for earlier dates.
    return ((day + 4) % 7 + 7) % 7;
}

function federalHolidays(year: number): Map<number, string> {
    const holidays = new Map<number, string>();
    const day = (month: number, date: number) => Date.UTC(year, month - 1, date) / DAY_MS;
    const observe = (date: number, name: string) => {
        const dayOfWeek = weekday(date);
        const offset = dayOfWeek === 6 ? -1 : dayOfWeek === 0 ? 1 : 0;
        holidays.set(date + offset, name);
    };
    const nthWeekday = (month: number, dayOfWeek: number, nth: number) => {
        const first = day(month, 1);
        return first + (dayOfWeek - weekday(first) + 7) % 7 + (nth - 1) * 7;
    };

    observe(day(1, 1), "New Year’s Day");
    holidays.set(nthWeekday(1, 1, 3), "Birthday of Martin Luther King, Jr.");
    holidays.set(nthWeekday(2, 1, 3), "Washington’s Birthday");
    const endOfMay = day(5, 31);
    holidays.set(endOfMay - (weekday(endOfMay) + 6) % 7, "Memorial Day");
    observe(day(6, 19), "Juneteenth National Independence Day");
    observe(day(7, 4), "Independence Day");
    holidays.set(nthWeekday(9, 1, 1), "Labor Day");
    holidays.set(nthWeekday(10, 1, 2), "Columbus Day");
    observe(day(11, 11), "Veterans Day");
    holidays.set(nthWeekday(11, 4, 4), "Thanksgiving Day");
    observe(day(12, 25), "Christmas Day");
    // A Saturday January 1 is observed on December 31 of this year.
    observe(day(13, 1), "New Year’s Day");

    return holidays;
}

function businessCalendar(excludeUsHolidays: boolean) {
    const min = parseDay(excludeUsHolidays ? US_HOLIDAY_MIN_DATE : MIN_DATE);
    const max = parseDay(excludeUsHolidays ? US_HOLIDAY_MAX_DATE : MAX_DATE);
    const holidays = new Map<number, Map<number, string>>();
    const excludedHolidays: ExcludedHoliday[] = [];

    return {
        contains: (day: number) => day >= min && day <= max,
        excludedHolidays,
        isBusinessDay(day: number) {
            const dayOfWeek = weekday(day);
            if (dayOfWeek === 0 || dayOfWeek === 6) return false;
            if (!excludeUsHolidays) return true;

            const year = new Date(day * DAY_MS).getUTCFullYear();
            let yearHolidays = holidays.get(year);
            if (!yearHolidays) {
                yearHolidays = federalHolidays(year);
                holidays.set(year, yearHolidays);
            }
            const name = yearHolidays.get(day);
            if (!name) return true;

            excludedHolidays.push({ date: formatDay(day), name });
            return false;
        },
    };
}

export function countBusinessDays(
    startDate: string,
    endDate: string,
    { includeStart = true, includeEnd = true, excludeUsHolidays = false } = {},
) {
    const start = parseDay(startDate);
    const end = parseDay(endDate);
    const calendar = businessCalendar(excludeUsHolidays);
    if (!calendar.contains(start) || !calendar.contains(end) || start > end) return null;

    let businessDays = 0;
    const first = start + Number(!includeStart);
    const last = end - Number(!includeEnd);
    for (let day = first; day <= last; day++) {
        if (calendar.isBusinessDay(day)) businessDays++;
    }

    return { businessDays, excludedHolidays: calendar.excludedHolidays };
}

export function addBusinessDays(startDate: string, offset: number, excludeUsHolidays = false) {
    let day = parseDay(startDate);
    const calendar = businessCalendar(excludeUsHolidays);
    if (!calendar.contains(day) || !Number.isSafeInteger(offset) || offset < 0) return null;

    let remaining = offset;
    while (remaining > 0) {
        day++;
        if (!calendar.contains(day)) return null;
        if (calendar.isBusinessDay(day)) remaining--;
    }

    return { date: formatDay(day), excludedHolidays: calendar.excludedHolidays };
}
