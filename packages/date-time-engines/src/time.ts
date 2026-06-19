export interface TimeClock {
    hours: number; // 0-23
    minutes: number; // 0-59
    seconds: number; // 0-59
}

export interface TimeDuration {
    readonly isNegative: boolean;
    hours: number;
    minutes: number;
    seconds: number;
    totalSeconds: number;
}

export interface TimeDurationResult {
    duration: TimeDuration;
    formatted: string;
}

export interface TimeClockResult {
    clock: TimeClock;
    formatted12Hour: string;
    formatted24Hour: string;
    daysCrossed: number; // If adding/subtracting crossed midnight
}

/**
 * Parses a string like "14:30" or "02:15 PM" into a 24-hour TimeClock.
 */
export function parseClockTime(timeStr: string): TimeClock {
    const trimmed = timeStr.trim().toUpperCase();

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    // Check for am/pm
    const isPM = trimmed.includes("PM");
    const isAM = trimmed.includes("AM");

    const cleanStr = trimmed.replace("AM", "").replace("PM", "").trim();
    const parts = cleanStr.split(":");

    if (parts.length >= 1) hours = parseInt(parts[0] || "0", 10) || 0;
    if (parts.length >= 2) minutes = parseInt(parts[1] || "0", 10) || 0;
    if (parts.length >= 3) seconds = parseInt(parts[2] || "0", 10) || 0;

    if (isPM && hours < 12) hours += 12;
    if (isAM && hours === 12) hours = 0;

    return { hours, minutes, seconds };
}

/**
 * Calculates the duration between two clock times.
 * If endTime is functionally 'earlier' than startTime, it assumes crossing midnight (next day).
 */
export function calculateTimeDifference(
    startTime: TimeClock,
    endTime: TimeClock,
): TimeDurationResult {
    const startSecs =
        startTime.hours * 3600 + startTime.minutes * 60 + startTime.seconds;
    let endSecs = endTime.hours * 3600 + endTime.minutes * 60 + endTime.seconds;

    if (endSecs < startSecs) {
        // Assume next day
        endSecs += 24 * 3600;
    }

    const diff = endSecs - startSecs;

    return {
        duration: buildDuration(diff),
        formatted: formatDuration(diff),
    };
}

/**
 * Adds or subtracts a duration to/from a clock time.
 */
export function shiftTime(
    time: TimeClock,
    duration: TimeDuration,
    operation: "add" | "subtract",
): TimeClockResult {
    const baseSecs = time.hours * 3600 + time.minutes * 60 + time.seconds;
    const modSecs = duration.totalSeconds;

    let totalSecs =
        operation === "add" ? baseSecs + modSecs : baseSecs - modSecs;

    let daysCrossed = 0;

    if (totalSecs < 0) {
        const days = Math.ceil(Math.abs(totalSecs) / (24 * 3600));
        daysCrossed = -days;
        totalSecs = (totalSecs % (24 * 3600)) + 24 * 3600;
        if (totalSecs === 24 * 3600) totalSecs = 0;
    } else {
        daysCrossed = Math.floor(totalSecs / (24 * 3600));
        totalSecs = totalSecs % (24 * 3600);
    }

    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = Math.floor(totalSecs % 60);

    const clock = { hours: h, minutes: m, seconds: s };

    return {
        clock,
        formatted12Hour: format12Hour(clock),
        formatted24Hour: format24Hour(clock),
        daysCrossed,
    };
}

/**
 * Formats a duration in seconds into a human-readable string.
 */
function buildDuration(totalSeconds: number): TimeDuration {
    const isNegative = totalSeconds < 0;
    const abs = Math.abs(totalSeconds);
    const hours = Math.floor(abs / 3600);
    const minutes = Math.floor((abs % 3600) / 60);
    const seconds = Math.floor(abs % 60);

    return { isNegative, hours, minutes, seconds, totalSeconds };
}

function formatDuration(totalSeconds: number): string {
    const duration = buildDuration(totalSeconds);
    const parts = [];
    if (duration.hours > 0)
        parts.push(`${duration.hours} hour${duration.hours !== 1 ? "s" : ""}`);
    if (duration.minutes > 0)
        parts.push(
            `${duration.minutes} minute${duration.minutes !== 1 ? "s" : ""}`,
        );
    if (duration.seconds > 0)
        parts.push(
            `${duration.seconds} second${duration.seconds !== 1 ? "s" : ""}`,
        );

    if (parts.length === 0) return "0 seconds";
    const sign = duration.isNegative ? "-" : "";
    return sign + parts.join(", ");
}

function format12Hour(clock: TimeClock): string {
    let h = clock.hours % 12;
    if (h === 0) h = 12; // 0 becomes 12 AM
    const ampm = clock.hours >= 12 ? "PM" : "AM";
    const m = clock.minutes.toString().padStart(2, "0");
    const sStr =
        clock.seconds > 0
            ? `:${clock.seconds.toString().padStart(2, "0")}`
            : "";
    return `${h}:${m}${sStr} ${ampm}`;
}

function format24Hour(clock: TimeClock): string {
    const h = clock.hours.toString().padStart(2, "0");
    const m = clock.minutes.toString().padStart(2, "0");
    const sStr =
        clock.seconds > 0
            ? `:${clock.seconds.toString().padStart(2, "0")}`
            : "";
    return `${h}:${m}${sStr}`;
}
