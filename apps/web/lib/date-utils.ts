// Calendar-date helpers that work on "YYYY-MM-DD" strings in UTC, so results never
// shift with the viewer's time zone or daylight-saving changes.

const DAY_MS = 86_400_000;

export function isoToMs(iso: string): number | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const ms = Date.parse(`${iso}T00:00:00Z`);
    return Number.isNaN(ms) ? null : ms;
}

export function msToIso(ms: number): string {
    return new Date(ms).toISOString().slice(0, 10);
}

export function addDaysIso(iso: string, days: number): string | null {
    const ms = isoToMs(iso);
    return ms === null ? null : msToIso(ms + days * DAY_MS);
}

export function daysBetween(fromIso: string, toIso: string): number | null {
    const a = isoToMs(fromIso);
    const b = isoToMs(toIso);
    return a === null || b === null ? null : Math.round((b - a) / DAY_MS);
}

/** Today's date in the viewer's local time zone, as YYYY-MM-DD. */
export function localTodayIso(now = new Date()): string {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

const LONG = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const MEDIUM = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export function formatIso(iso: string | null, style: "long" | "medium" | "short" = "long"): string {
    const ms = iso ? isoToMs(iso) : null;
    if (ms === null) return "—";
    return (style === "long" ? LONG : style === "medium" ? MEDIUM : SHORT).format(ms);
}

export function weekdayOf(iso: string): number {
    return new Date(isoToMs(iso) ?? 0).getUTCDay();
}
