export type BandwidthUnit =
    | "bps"
    | "kbps"
    | "mbps"
    | "gbps"
    | "tbps"
    | "byte"
    | "kb"
    | "mb"
    | "gb"
    | "tb";

export interface BandwidthResult {
    bps: number;
    kbps: number;
    mbps: number;
    gbps: number;
    tbps: number;
    byte: number;
    kb: number;
    mb: number;
    gb: number;
    tb: number;
    transferTimes: {
        fileSize: number;
        fileUnit: BandwidthUnit;
        seconds: number;
        formattedTime: string;
    } | null;
}

const UNIT_MULTIPLIERS: Record<BandwidthUnit, number> = {
    // Base unit: bits per second (bps)
    bps: 1,
    kbps: 1000,
    mbps: 1000 * 1000,
    gbps: 1000 * 1000 * 1000,
    tbps: 1000 * 1000 * 1000 * 1000,

    // Storage units (convert to bits: * 8)
    byte: 8,
    kb: 1024 * 8, // 1 KB = 1024 Bytes
    mb: 1024 * 1024 * 8,
    gb: 1024 * 1024 * 1024 * 8,
    tb: 1024 * 1024 * 1024 * 1024 * 8,
};

export function convertBandwidth(
    value: number,
    fromUnit: BandwidthUnit,
): BandwidthResult {
    const valueInBps = value * UNIT_MULTIPLIERS[fromUnit];

    const formatTransferTime = (seconds: number): string => {
        if (seconds < 60) return `${seconds.toFixed(2)} sec`;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.round(seconds % 60);
        if (minutes < 60) return `${minutes} min ${remainingSeconds} sec`;
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        if (hours < 24) return `${hours} hr ${remainingMinutes} min`;

        return "> 1 day";
    };

    return {
        bps: valueInBps,
        kbps: valueInBps / 1000,
        mbps: valueInBps / 1e6,
        gbps: valueInBps / 1e9,
        tbps: valueInBps / 1e12,
        byte: valueInBps / 8,
        kb: valueInBps / (1024 * 8),
        mb: valueInBps / (1024 * 1024 * 8),
        gb: valueInBps / (1024 * 1024 * 1024 * 8),
        tb: valueInBps / (1024 * 1024 * 1024 * 1024 * 8),
        transferTimes: null, // This function just converts units
    };
}

export function calculateTransferTime(
    fileSize: number,
    fileUnit: BandwidthUnit,
    speed: number,
    speedUnit: BandwidthUnit,
): number {
    const fileBits = fileSize * UNIT_MULTIPLIERS[fileUnit];
    const speedBps = speed * UNIT_MULTIPLIERS[speedUnit];

    if (speedBps === 0) return Infinity;

    return fileBits / speedBps;
}

export function formatTime(seconds: number): string {
    if (!isFinite(seconds)) return "Infinity";
    if (seconds < 1) return "< 1 sec";
    if (seconds < 60) return `${seconds.toFixed(1)} sec`;

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    if (minutes < 60) return `${minutes} min ${remainingSeconds} sec`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (hours < 24) return `${hours} hr ${remainingMinutes} min`;

    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days} day${days > 1 ? "s" : ""} ${remainingHours} hr`;
}
