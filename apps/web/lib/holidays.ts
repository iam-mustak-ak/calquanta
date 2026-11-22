// Upcoming popular dates for countdowns. Dates are calendar dates (YYYY-MM-DD).

function iso(year: number, month: number, day: number) {
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function nthWeekday(year: number, month: number, weekday: number, nth: number) {
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    return iso(year, month, 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7);
}

/** Western (Gregorian) Easter Sunday — Anonymous Gregorian algorithm. */
export function easterSunday(year: number) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return iso(year, month, day);
}

const EVENTS: { name: string; date: (year: number) => string }[] = [
    { name: "New Year's Day", date: (y) => iso(y, 1, 1) },
    { name: "Valentine's Day", date: (y) => iso(y, 2, 14) },
    { name: "St. Patrick's Day", date: (y) => iso(y, 3, 17) },
    { name: "Easter", date: easterSunday },
    { name: "Mother's Day (US)", date: (y) => nthWeekday(y, 5, 0, 2) },
    { name: "Father's Day (US)", date: (y) => nthWeekday(y, 6, 0, 3) },
    { name: "Summer (June solstice)", date: (y) => iso(y, 6, 21) },
    { name: "Independence Day (US)", date: (y) => iso(y, 7, 4) },
    { name: "Halloween", date: (y) => iso(y, 10, 31) },
    { name: "Thanksgiving (US)", date: (y) => nthWeekday(y, 11, 4, 4) },
    { name: "Black Friday", date: (y) => {
        const t = nthWeekday(y, 11, 4, 4);
        return iso(y, 11, Number(t.slice(8)) + 1);
    } },
    { name: "Christmas", date: (y) => iso(y, 12, 25) },
    { name: "New Year's Eve", date: (y) => iso(y, 12, 31) },
];

/** The next occurrence of each event on or after `today`, soonest first. */
export function upcomingEvents(today: string) {
    const year = Number(today.slice(0, 4));
    return EVENTS.map((event) => {
        const thisYear = event.date(year);
        return { name: event.name, date: thisYear >= today ? thisYear : event.date(year + 1) };
    }).sort((a, b) => a.date.localeCompare(b.date));
}
