// Unit factors relative to each category's base unit (exact SI definitions where they exist).

export interface UnitDef {
    id: string;
    label: string;
    factor: number; // base units per 1 of this unit
}

export interface UnitCategory {
    id: string;
    label: string;
    units: UnitDef[];
    defaults: [string, string];
}

export const UNIT_CATEGORIES: UnitCategory[] = [
    {
        id: "length",
        label: "Length",
        defaults: ["ft", "m"],
        units: [
            { id: "mm", label: "Millimeters (mm)", factor: 0.001 },
            { id: "cm", label: "Centimeters (cm)", factor: 0.01 },
            { id: "m", label: "Meters (m)", factor: 1 },
            { id: "km", label: "Kilometers (km)", factor: 1000 },
            { id: "in", label: "Inches (in)", factor: 0.0254 },
            { id: "ft", label: "Feet (ft)", factor: 0.3048 },
            { id: "yd", label: "Yards (yd)", factor: 0.9144 },
            { id: "mi", label: "Miles (mi)", factor: 1609.344 },
            { id: "nmi", label: "Nautical miles (nmi)", factor: 1852 },
        ],
    },
    {
        id: "weight",
        label: "Weight",
        defaults: ["lb", "kg"],
        units: [
            { id: "mg", label: "Milligrams (mg)", factor: 1e-6 },
            { id: "g", label: "Grams (g)", factor: 0.001 },
            { id: "kg", label: "Kilograms (kg)", factor: 1 },
            { id: "t", label: "Metric tons (t)", factor: 1000 },
            { id: "oz", label: "Ounces (oz)", factor: 0.028349523125 },
            { id: "lb", label: "Pounds (lb)", factor: 0.45359237 },
            { id: "st", label: "Stone (st)", factor: 6.35029318 },
            { id: "ton", label: "US tons (short)", factor: 907.18474 },
        ],
    },
    {
        id: "volume",
        label: "Volume",
        defaults: ["gal", "l"],
        units: [
            { id: "ml", label: "Milliliters (mL)", factor: 0.001 },
            { id: "l", label: "Liters (L)", factor: 1 },
            { id: "m3", label: "Cubic meters (m³)", factor: 1000 },
            { id: "tsp", label: "Teaspoons (US)", factor: 0.00492892159375 },
            { id: "tbsp", label: "Tablespoons (US)", factor: 0.01478676478125 },
            { id: "floz", label: "Fluid ounces (US)", factor: 0.0295735295625 },
            { id: "cup", label: "Cups (US)", factor: 0.2365882365 },
            { id: "pt", label: "Pints (US)", factor: 0.473176473 },
            { id: "qt", label: "Quarts (US)", factor: 0.946352946 },
            { id: "gal", label: "Gallons (US)", factor: 3.785411784 },
            { id: "impgal", label: "Gallons (UK)", factor: 4.54609 },
        ],
    },
    {
        id: "area",
        label: "Area",
        defaults: ["sqft", "sqm"],
        units: [
            { id: "sqcm", label: "Square centimeters", factor: 0.0001 },
            { id: "sqm", label: "Square meters (m²)", factor: 1 },
            { id: "ha", label: "Hectares (ha)", factor: 10_000 },
            { id: "sqkm", label: "Square kilometers", factor: 1_000_000 },
            { id: "sqin", label: "Square inches", factor: 0.00064516 },
            { id: "sqft", label: "Square feet (ft²)", factor: 0.09290304 },
            { id: "sqyd", label: "Square yards", factor: 0.83612736 },
            { id: "acre", label: "Acres", factor: 4046.8564224 },
            { id: "sqmi", label: "Square miles", factor: 2_589_988.110336 },
        ],
    },
    {
        id: "speed",
        label: "Speed",
        defaults: ["mph", "kmh"],
        units: [
            { id: "ms", label: "Meters per second", factor: 1 },
            { id: "kmh", label: "Kilometers per hour", factor: 1 / 3.6 },
            { id: "mph", label: "Miles per hour", factor: 0.44704 },
            { id: "fts", label: "Feet per second", factor: 0.3048 },
            { id: "kn", label: "Knots", factor: 1852 / 3600 },
        ],
    },
    {
        id: "data",
        label: "Data",
        defaults: ["gb", "mb"],
        units: [
            { id: "bit", label: "Bits", factor: 0.125 },
            { id: "b", label: "Bytes (B)", factor: 1 },
            { id: "kb", label: "Kilobytes (kB)", factor: 1e3 },
            { id: "mb", label: "Megabytes (MB)", factor: 1e6 },
            { id: "gb", label: "Gigabytes (GB)", factor: 1e9 },
            { id: "tb", label: "Terabytes (TB)", factor: 1e12 },
            { id: "kib", label: "Kibibytes (KiB)", factor: 1024 },
            { id: "mib", label: "Mebibytes (MiB)", factor: 1024 ** 2 },
            { id: "gib", label: "Gibibytes (GiB)", factor: 1024 ** 3 },
            { id: "tib", label: "Tebibytes (TiB)", factor: 1024 ** 4 },
        ],
    },
];

export function convert(value: number, from: UnitDef, to: UnitDef) {
    return (value * from.factor) / to.factor;
}

export function formatNumber(value: number) {
    if (!Number.isFinite(value)) return "—";
    if (value !== 0 && (Math.abs(value) >= 1e15 || Math.abs(value) < 1e-6)) return value.toExponential(6);
    return Number(value.toPrecision(10)).toLocaleString("en-US", { maximumFractionDigits: 10 });
}
