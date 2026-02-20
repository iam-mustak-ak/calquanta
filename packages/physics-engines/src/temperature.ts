export type TemperatureUnit = "celsius" | "fahrenheit" | "kelvin" | "rankine";

export interface TemperatureResult {
    celsius: number;
    fahrenheit: number;
    kelvin: number;
    rankine: number;
}

export function convertTemperature(
    value: number,
    from: TemperatureUnit,
): TemperatureResult {
    // 1. Convert everything to Celsius as a base
    let celsius: number;

    switch (from) {
        case "celsius":
            celsius = value;
            break;
        case "fahrenheit":
            celsius = (value - 32) * (5 / 9);
            break;
        case "kelvin":
            celsius = value - 273.15;
            break;
        case "rankine":
            celsius = (value - 491.67) * (5 / 9);
            break;
        default:
            celsius = value;
    }

    // 2. Convert from Celsius to all other units
    const fahrenheit = celsius * (9 / 5) + 32;
    const kelvin = celsius + 273.15;
    const rankine = celsius * (9 / 5) + 491.67;

    return {
        celsius: parseFloat(celsius.toFixed(2)),
        fahrenheit: parseFloat(fahrenheit.toFixed(2)),
        kelvin: parseFloat(kelvin.toFixed(2)),
        rankine: parseFloat(rankine.toFixed(2)),
    };
}
