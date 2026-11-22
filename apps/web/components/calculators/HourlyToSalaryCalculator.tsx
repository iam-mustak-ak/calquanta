"use client";

import { useState } from "react";
import { BigResult, Field, NumberInput, Panel, ResultPanel, Segmented, StatList, ToolFrame, num, usd } from "@/components/tools/ToolUi";

type Period = "hourly" | "daily" | "weekly" | "biweekly" | "semimonthly" | "monthly" | "annual";

const PERIODS: { value: Period; label: string }[] = [
    { value: "hourly", label: "Hourly" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "biweekly", label: "Biweekly" },
    { value: "semimonthly", label: "Semimonthly" },
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: "Annual" },
];

/** How many of each pay period are in a year, given the work schedule. */
function periodsPerYear(period: Period, hoursPerWeek: number, daysPerWeek: number, weeksPerYear: number) {
    switch (period) {
        case "hourly": return hoursPerWeek * weeksPerYear;
        case "daily": return daysPerWeek * weeksPerYear;
        case "weekly": return weeksPerYear;
        case "biweekly": return weeksPerYear / 2;
        case "semimonthly": return 24;
        case "monthly": return 12;
        case "annual": return 1;
    }
}

export function HourlyToSalaryCalculator() {
    const [amount, setAmount] = useState("25");
    const [from, setFrom] = useState<Period>("hourly");
    const [hours, setHours] = useState("40");
    const [days, setDays] = useState("5");
    const [weeks, setWeeks] = useState("52");

    const a = num(amount);
    const h = num(hours);
    const d = num(days);
    const w = num(weeks);
    const valid = a !== null && a >= 0 && h !== null && h > 0 && h <= 168 && d !== null && d > 0 && d <= 7 && w !== null && w > 0 && w <= 52;
    const annual = valid ? a * periodsPerYear(from, h, d, w) : null;
    const per = (p: Period) => (annual === null ? "—" : usd.format(annual / periodsPerYear(p, h!, d!, w!)));

    return (
        <ToolFrame
            title="Hourly to Salary Calculator"
            intro="Convert an hourly wage to an annual salary, or any salary to an hourly rate. See the same pay as daily, weekly, biweekly, semimonthly, monthly and yearly amounts."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <Segmented name="pay-period" legend="I know my pay per" value={from} options={PERIODS} onChange={setFrom} />
                    <Field label={`${PERIODS.find((p) => p.value === from)!.label} pay ($)`}><NumberInput value={amount} onChange={setAmount} min={0} /></Field>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="Hours per week"><NumberInput value={hours} onChange={setHours} min={1} max={168} /></Field>
                        <Field label="Days per week"><NumberInput value={days} onChange={setDays} min={1} max={7} /></Field>
                        <Field label="Weeks per year" hint="52 minus unpaid weeks off"><NumberInput value={weeks} onChange={setWeeks} min={1} max={52} /></Field>
                    </div>
                    {!valid && <p className="text-sm text-red-600">Check the pay and schedule values.</p>}
                </Panel>

                <ResultPanel>
                    <BigResult
                        label={from === "annual" ? "Hourly rate" : "Annual salary"}
                        value={from === "annual" ? per("hourly") : per("annual")}
                        note={valid ? `Based on ${h} hours a week for ${w} weeks a year (${(h! * w!).toLocaleString("en-US")} hours)` : undefined}
                    />
                    <StatList items={PERIODS.filter((p) => p.value !== from).map((p) => ({ label: p.label, value: per(p.value) }))} />
                    <p className="text-xs text-slate-600 dark:text-slate-400">Gross pay before taxes and deductions. Biweekly assumes 26 paychecks in a 52-week year.</p>
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
