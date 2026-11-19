"use client";

import { useMemo, useState } from "react";
import {
    addBusinessDays,
    countBusinessDays,
    US_HOLIDAY_MAX_DATE,
    US_HOLIDAY_MIN_DATE,
} from "@workspace/date-time-engines";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeZone: "UTC",
});

const INPUT_CLASS = "block min-w-0 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white";
const LABEL_CLASS = "block space-y-2 text-sm font-semibold";
const CHECKBOX_CLASS = "size-4 shrink-0 accent-brand";

export function BusinessDaysCalculator() {
    const [mode, setMode] = useState<"count" | "add">("count");
    const [startDate, setStartDate] = useState("2027-07-02");
    const [endDate, setEndDate] = useState("2027-07-06");
    const [offset, setOffset] = useState("1");
    const [includeStart, setIncludeStart] = useState(true);
    const [includeEnd, setIncludeEnd] = useState(true);
    const [excludeUsHolidays, setExcludeUsHolidays] = useState(false);

    const result = useMemo(() => {
        if (mode === "count") {
            return countBusinessDays(startDate, endDate, { includeStart, includeEnd, excludeUsHolidays });
        }
        return offset === "" ? null : addBusinessDays(startDate, Number(offset), excludeUsHolidays);
    }, [mode, startDate, endDate, offset, includeStart, includeEnd, excludeUsHolidays]);

    const minDate = excludeUsHolidays ? US_HOLIDAY_MIN_DATE : "0001-01-01";
    const maxDate = excludeUsHolidays ? US_HOLIDAY_MAX_DATE : "9999-12-31";
    const reversedDates = startDate && endDate && endDate < startDate;
    const invalidOffset = offset === "" || !Number.isSafeInteger(Number(offset)) || Number(offset) < 0;

    let message = "Enter valid dates to calculate business days.";
    if (mode === "count" && reversedDates) {
        message = "Choose an end date on or after the start date.";
    } else if (mode === "add" && invalidOffset) {
        message = "Enter a whole number of business days, zero or greater.";
    } else if (excludeUsHolidays) {
        message = "Use dates and results between 2021 and 2099 for the U.S. federal holiday option.";
    } else if (mode === "add" && startDate) {
        message = "Choose a valid start date and an offset that ends by December 31, 9999.";
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Business Days Calculator</h1>
            <p className="mb-8 mt-3 text-slate-600 dark:text-slate-300">
                Count working days between two dates or add business days to a date. Skip weekends and optionally exclude observed U.S. federal holidays.
            </p>

            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 sm:p-7">
                    <fieldset>
                        <legend className="mb-2 text-sm font-semibold">Calculation</legend>
                        <div className="flex flex-wrap gap-x-5 gap-y-3">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="radio" name="business-days-mode" checked={mode === "count"} onChange={() => setMode("count")} className={CHECKBOX_CLASS} />
                                Count between dates
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="radio" name="business-days-mode" checked={mode === "add"} onChange={() => setMode("add")} className={CHECKBOX_CLASS} />
                                Add business days
                            </label>
                        </div>
                    </fieldset>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className={LABEL_CLASS}>
                            Start date
                            <input type="date" value={startDate} min={minDate} max={maxDate} onChange={(event) => setStartDate(event.target.value)} className={INPUT_CLASS} />
                        </label>
                        {mode === "count" ? (
                            <label className={LABEL_CLASS}>
                                End date
                                <input type="date" value={endDate} min={minDate} max={maxDate} onChange={(event) => setEndDate(event.target.value)} className={INPUT_CLASS} />
                            </label>
                        ) : (
                            <label className={LABEL_CLASS}>
                                Business days to add
                                <input type="number" value={offset} min="0" step="1" onChange={(event) => setOffset(event.target.value)} className={INPUT_CLASS} />
                            </label>
                        )}
                    </div>

                    {mode === "count" ? (
                        <div className="flex flex-wrap gap-x-5 gap-y-3">
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={includeStart} onChange={(event) => setIncludeStart(event.target.checked)} className={CHECKBOX_CLASS} />
                                Include start date
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={includeEnd} onChange={(event) => setIncludeEnd(event.target.checked)} className={CHECKBOX_CLASS} />
                                Include end date
                            </label>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                            Counting starts the day after the start date. Adding zero returns the start date.
                        </p>
                    )}

                    <label className="flex items-center gap-2 text-sm font-semibold">
                        <input type="checkbox" checked={excludeUsHolidays} onChange={(event) => setExcludeUsHolidays(event.target.checked)} className={CHECKBOX_CLASS} />
                        Exclude observed U.S. federal holidays
                    </label>
                </div>

                <div className="space-y-4 rounded-2xl border border-brand/30 bg-brand/5 p-5 sm:p-7">
                    <div role="status" aria-atomic="true">
                        <h2 className="text-lg font-bold">{mode === "count" ? "Business days" : "Resulting date"}</h2>
                        {result ? (
                            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                                {"businessDays" in result
                                    ? result.businessDays.toLocaleString("en-US")
                                    : DATE_FORMAT.format(new Date(`${result.date}T00:00:00Z`))}
                            </p>
                        ) : (
                            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{message}</p>
                        )}
                    </div>
                    {excludeUsHolidays && result && (
                        <section className="border-t border-brand/20 pt-4">
                            <h3 className="text-sm font-semibold">Federal holidays skipped</h3>
                            {result.excludedHolidays.length ? (
                                <ul className="mt-2 max-h-52 space-y-1 overflow-auto text-sm">
                                    {result.excludedHolidays.map(({ date, name }) => (
                                        <li key={date}><time dateTime={date}>{date}</time> · {name}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-2 text-sm">None in the counted period.</p>
                            )}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}
