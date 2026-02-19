export function textToBinary(text: string): string {
    return text
        .split("")
        .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
        .join(" ");
}

export function binaryToText(binary: string): string {
    // Clean input: remove spaces, newlines, etc.
    const cleanBinary = binary.replace(/[^01]/g, "");
    const bytes = cleanBinary.match(/.{1,8}/g) || [];
    return bytes.map((byte) => String.fromCharCode(parseInt(byte, 2))).join("");
}

export function decimalToBinary(decimal: string): string {
    // Handle large integers if necessary, or just standard
    try {
        const num = BigInt(decimal);
        return num.toString(2);
    } catch {
        return "";
    }
}

export function binaryToDecimal(binary: string): string {
    const cleanBinary = binary.replace(/[^01]/g, "");
    if (!cleanBinary) return "";
    try {
        return BigInt(`0b${cleanBinary}`).toString(10);
    } catch {
        return "";
    }
}

export function hexToBinary(hex: string): string {
    const cleanHex = hex.replace(/[^0-9a-fA-F]/g, "");
    if (!cleanHex) return "";
    try {
        return BigInt(`0x${cleanHex}`).toString(2);
    } catch {
        return "";
    }
}

export function binaryToHex(binary: string): string {
    const cleanBinary = binary.replace(/[^01]/g, "");
    if (!cleanBinary) return "";
    try {
        return BigInt(`0b${cleanBinary}`).toString(16).toUpperCase();
    } catch {
        return "";
    }
}

function parseBigInt(str: string, base: number): bigint {
    let result = BigInt(0);
    const bigBase = BigInt(base);
    for (const char of str) {
        // parseInt handles a-z, A-Z correctly for base > 10
        const val = parseInt(char, base);
        if (isNaN(val)) throw new Error("Invalid char");
        result = result * bigBase + BigInt(val);
    }
    return result;
}

/**
 * Convert a number string from one base (radix) to another.
 * Supports bases 2 through 36.
 */
export function convertBase(
    value: string,
    fromBase: number,
    toBase: number,
): string {
    if (fromBase < 2 || fromBase > 36 || toBase < 2 || toBase > 36) {
        return "Invalid Base"; // Or throw error
    }

    // Clean input? Maybe strip spaces.
    // If base is hex (16), 0-9a-f are valid.
    const cleanValue = value.replace(/\s/g, "");
    if (!cleanValue) return "";

    try {
        // Special case for base 10 input to avoid custom parse if possible?
        // BigInt(string) only takes decimal unless prefix 0x etc.
        let bigIntVal: bigint;
        if (fromBase === 10) {
            bigIntVal = BigInt(cleanValue);
        } else {
            bigIntVal = parseBigInt(cleanValue, fromBase);
        }

        return bigIntVal.toString(toBase).toUpperCase();
    } catch {
        return "Error";
    }
}
