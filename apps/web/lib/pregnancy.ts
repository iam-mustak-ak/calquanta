import { addDaysIso, daysBetween } from "./date-utils";

export type DueDateMethod = "lmp" | "conception" | "ivf3" | "ivf5";

export const PREGNANCY_DAYS = 280; // 40 weeks from the first day of the last menstrual period

/**
 * Estimated due date.
 * - lmp: Naegele's rule, LMP + 280 days, shifted by (cycle length − 28).
 * - conception: conception + 266 days.
 * - ivf3 / ivf5: transfer date + 263 / 261 days (embryo age already counted).
 */
export function estimateDueDate(method: DueDateMethod, date: string, cycleLength = 28): string | null {
    switch (method) {
        case "lmp":
            return addDaysIso(date, PREGNANCY_DAYS + (cycleLength - 28));
        case "conception":
            return addDaysIso(date, 266);
        case "ivf3":
            return addDaysIso(date, 263);
        case "ivf5":
            return addDaysIso(date, 261);
    }
}

export interface PregnancyProgress {
    dueDate: string;
    /** Equivalent LMP date (due date − 280 days); gestational age is counted from it. */
    datingStart: string;
    conception: string;
    gestationalDays: number | null;
    weeks: number;
    days: number;
    trimester: 1 | 2 | 3 | null;
    daysToGo: number | null;
    milestones: { label: string; date: string }[];
}

export function pregnancyProgress(dueDate: string, today: string | null): PregnancyProgress {
    const datingStart = addDaysIso(dueDate, -PREGNANCY_DAYS)!;
    const gestationalDays = today ? daysBetween(datingStart, today) : null;
    const g = gestationalDays ?? 0;
    const inRange = gestationalDays !== null && gestationalDays >= 0 && gestationalDays <= 300;
    return {
        dueDate,
        datingStart,
        conception: addDaysIso(datingStart, 14)!,
        gestationalDays: inRange ? gestationalDays : null,
        weeks: Math.floor(g / 7),
        days: g % 7,
        trimester: !inRange ? null : g < 14 * 7 ? 1 : g < 28 * 7 ? 2 : 3,
        daysToGo: today ? daysBetween(today, dueDate) : null,
        milestones: [
            { label: "Heartbeat usually visible on ultrasound (6 weeks)", date: addDaysIso(datingStart, 42)! },
            { label: "End of first trimester (13 weeks 6 days)", date: addDaysIso(datingStart, 13 * 7 + 6)! },
            { label: "Anatomy scan window opens (18 weeks)", date: addDaysIso(datingStart, 18 * 7)! },
            { label: "End of second trimester (27 weeks 6 days)", date: addDaysIso(datingStart, 27 * 7 + 6)! },
            { label: "Early term begins (37 weeks)", date: addDaysIso(datingStart, 37 * 7)! },
            { label: "Full term begins (39 weeks)", date: addDaysIso(datingStart, 39 * 7)! },
            { label: "Estimated due date (40 weeks)", date: dueDate },
            { label: "Late term begins (41 weeks)", date: addDaysIso(datingStart, 41 * 7)! },
        ],
    };
}

export interface OvulationCycle {
    periodStart: string;
    fertileStart: string;
    ovulation: string;
    fertileEnd: string;
    nextPeriod: string;
}

/**
 * Ovulation usually happens about 14 days before the next period (luteal phase).
 * The fertile window is the five days before ovulation plus ovulation day.
 */
export function ovulationCycles(lastPeriod: string, cycleLength: number, count = 3, lutealPhase = 14): OvulationCycle[] {
    const cycles: OvulationCycle[] = [];
    for (let i = 0; i < count; i++) {
        const periodStart = addDaysIso(lastPeriod, i * cycleLength);
        if (!periodStart) return [];
        const nextPeriod = addDaysIso(periodStart, cycleLength)!;
        const ovulation = addDaysIso(nextPeriod, -lutealPhase)!;
        cycles.push({
            periodStart,
            fertileStart: addDaysIso(ovulation, -5)!,
            ovulation,
            fertileEnd: ovulation,
            nextPeriod,
        });
    }
    return cycles;
}
