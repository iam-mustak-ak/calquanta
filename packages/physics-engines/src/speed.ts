export type SpeedUnit = "km/h" | "mph" | "m/s" | "knots" | "ft/s";
export type DistanceUnit = "km" | "miles" | "m" | "feet";
export type TimeUnit = "hours" | "minutes" | "seconds";

export interface SpeedResult {
    speed: number;
    distance: number;
    time: number;
    formattedSpeed: Record<SpeedUnit, number>;
}

const DISTANCE_TO_METERS: Record<DistanceUnit, number> = {
    km: 1000,
    miles: 1609.34,
    m: 1,
    feet: 0.3048,
};

const TIME_TO_SECONDS: Record<TimeUnit, number> = {
    hours: 3600,
    minutes: 60,
    seconds: 1,
};

const METERS_PER_SECOND_TO_UNITS: Record<SpeedUnit, number> = {
    "m/s": 1,
    "km/h": 3.6,
    mph: 2.23694,
    knots: 1.94384,
    "ft/s": 3.28084,
};

export function calculateSpeed(
    distance: number,
    distanceUnit: DistanceUnit,
    time: number,
    timeUnit: TimeUnit,
): Record<SpeedUnit, number> {
    const distanceInMeters = distance * DISTANCE_TO_METERS[distanceUnit];
    const timeInSeconds = time * TIME_TO_SECONDS[timeUnit];

    if (timeInSeconds === 0)
        return {
            "km/h": 0,
            mph: 0,
            "m/s": 0,
            knots: 0,
            "ft/s": 0,
        };

    const speedInMps = distanceInMeters / timeInSeconds;

    return {
        "m/s": speedInMps,
        "km/h": speedInMps * METERS_PER_SECOND_TO_UNITS["km/h"],
        mph: speedInMps * METERS_PER_SECOND_TO_UNITS["mph"],
        knots: speedInMps * METERS_PER_SECOND_TO_UNITS["knots"],
        "ft/s": speedInMps * METERS_PER_SECOND_TO_UNITS["ft/s"],
    };
}

export function calculateDistance(
    speed: number,
    speedUnit: SpeedUnit,
    time: number,
    timeUnit: TimeUnit,
    outputUnit: DistanceUnit,
): number {
    // Convert speed to m/s
    const speedInMps = speed / METERS_PER_SECOND_TO_UNITS[speedUnit];
    const timeInSeconds = time * TIME_TO_SECONDS[timeUnit];
    const distanceInMeters = speedInMps * timeInSeconds;

    return distanceInMeters / DISTANCE_TO_METERS[outputUnit];
}

export function calculateTime(
    distance: number,
    distanceUnit: DistanceUnit,
    speed: number,
    speedUnit: SpeedUnit,
    outputUnit: TimeUnit,
): number {
    const distanceInMeters = distance * DISTANCE_TO_METERS[distanceUnit];
    const speedInMps = speed / METERS_PER_SECOND_TO_UNITS[speedUnit];

    if (speedInMps === 0) {
        return distanceInMeters === 0 ? 0 : Infinity;
    }

    const timeInSeconds = distanceInMeters / speedInMps;
    return timeInSeconds / TIME_TO_SECONDS[outputUnit];
}
