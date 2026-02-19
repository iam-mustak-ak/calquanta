export interface SubnetInfo {
    ipVersion: 4 | 6;
    ipAddress: string;
    cidr: number;
    networkAddress: string;
    broadcastAddress?: string; // IPv4 only
    firstHost: string;
    lastHost: string;
    totalHosts: string; // Changed to string for BigInt
    usableHosts: string; // Changed to string for BigInt
    subnetMask?: string; // IPv4 only usually, or represented differently
    wildcardMask?: string; // IPv4 only
    binaryIp?: string;
    binarySubnetMask?: string;
    ipClass?: string; // IPv4 only
    ipType:
        | "Public"
        | "Private"
        | "Loopback"
        | "Reserved"
        | "Multicast"
        | "Link-Local"
        | "Unique Local"
        | "Global Unicast";
}

/**
 * Validates if the given string is a valid IPv4 address.
 */
export function isValidIp(ip: string): boolean {
    const parts = ip.split(".");
    if (parts.length !== 4) return false;
    return parts.every((part) => {
        const num = parseInt(part, 10);
        return !isNaN(num) && num >= 0 && num <= 255 && part === num.toString();
    });
}

/**
 * Validates if the given string is a valid IPv6 address.
 */
export function isValidIpV6(ip: string): boolean {
    // Basic regex for IPv6 validation
    const regex =
        /^(?:(?:[a-fA-F0-9]{1,4}:){7}[a-fA-F0-9]{1,4}|(?:[a-fA-F0-9]{1,4}:){1,7}:|(?:[a-fA-F0-9]{1,4}:){1,6}:[a-fA-F0-9]{1,4}|(?:[a-fA-F0-9]{1,4}:){1,5}(?::[a-fA-F0-9]{1,4}){1,2}|(?:[a-fA-F0-9]{1,4}:){1,4}(?::[a-fA-F0-9]{1,4}){1,3}|(?:[a-fA-F0-9]{1,4}:){1,3}(?::[a-fA-F0-9]{1,4}){1,4}|(?:[a-fA-F0-9]{1,4}:){1,2}(?::[a-fA-F0-9]{1,4}){1,5}|[a-fA-F0-9]{1,4}:(?:(?::[a-fA-F0-9]{1,4}){1,6})|:(?:(?::[a-fA-F0-9]{1,4}){1,7}|:)|fe80:(?::[a-fA-F0-9]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(?:ffff(?::0{1,4}){0,1}:){0,1}(?:(?:25[0-5]|(?:2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(?:25[0-5]|(?:2[0-4]|1{0,1}[0-9]){0,1}[0-9])|(?:[a-fA-F0-9]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(?:25[0-5]|(?:2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
    return regex.test(ip);
}

/**
 * Validates if the given CIDR is valid (0-32).
 */
export function isValidCidr(cidr: number): boolean {
    return cidr >= 0 && cidr <= 32;
}

/**
 * Validates if the given CIDR is valid for IPv6 (0-128).
 */
export function isValidCidrV6(cidr: number): boolean {
    return cidr >= 0 && cidr <= 128;
}

/**
 * IPv4: Converts an IP address string to a 32-bit unsigned integer.
 */
function ipToLong(ip: string): number {
    return (
        ip.split(".").reduce((acc, octet) => {
            return (acc << 8) + parseInt(octet, 10);
        }, 0) >>> 0
    );
}

/**
 * IPv4: Converts a 32-bit unsigned integer to an IP address string.
 */
function longToIp(long: number): string {
    return [
        (long >>> 24) & 255,
        (long >>> 16) & 255,
        (long >>> 8) & 255,
        long & 255,
    ].join(".");
}

/**
 * IPv4: Converts an IP address to its binary string representation.
 */
function ipToBinary(ip: string): string {
    return ip
        .split(".")
        .map((octet) => parseInt(octet, 10).toString(2).padStart(8, "0"))
        .join(".");
}

/**
 * IPv4: Calculates the subnet mask from a CIDR prefix length.
 */
function cidrToSubnetMask(cidr: number): number {
    if (cidr === 0) return 0;
    return (-1 << (32 - cidr)) >>> 0;
}

/**
 * IPv4: Determines the IP class (A, B, C, D, E).
 */
function getIpClass(firstOctet: number): string {
    if (firstOctet >= 0 && firstOctet <= 127) return "A";
    if (firstOctet >= 128 && firstOctet <= 191) return "B";
    if (firstOctet >= 192 && firstOctet <= 223) return "C";
    if (firstOctet >= 224 && firstOctet <= 239) return "D"; // Multicast
    return "E"; // Reserved
}

/**
 * IPv4: Determines the IP type (Public, Private, Loopback, Reserved).
 */
function getIpType(
    ipLong: number,
): "Public" | "Private" | "Loopback" | "Reserved" | "Link-Local" {
    // Private ranges:
    // 10.0.0.0 - 10.255.255.255 (10.0.0.0/8)
    // 172.16.0.0 - 172.31.255.255 (172.16.0.0/12)
    // 192.168.0.0 - 192.168.255.255 (192.168.0.0/16)

    // Loopback: 127.0.0.0/8

    const octet1 = (ipLong >>> 24) & 255;
    const octet2 = (ipLong >>> 16) & 255;

    if (octet1 === 127) return "Loopback";
    if (octet1 === 10) return "Private";
    if (octet1 === 172 && octet2 >= 16 && octet2 <= 31) return "Private";
    if (octet1 === 192 && octet2 === 168) return "Private";
    if (octet1 === 169 && octet2 === 254) return "Link-Local";

    if (octet1 >= 224) return "Reserved"; // Multicast & Future use defined as reserved for this context

    return "Public";
}

/**
 * IPv6 Helper: Expands compressed IPv6 address to full 8-group hex string
 */
function expandIpV6(ip: string): string {
    let parts = ip.split(":");
    if (ip.indexOf("::") !== -1) {
        const doubleColonIndex = ip.indexOf("::");
        const left = ip
            .substring(0, doubleColonIndex)
            .split(":")
            .filter(Boolean);
        const right = ip
            .substring(doubleColonIndex + 2)
            .split(":")
            .filter(Boolean);
        const missing = 8 - (left.length + right.length);
        const zeros = Array(missing).fill("0000");
        parts = [...left, ...zeros, ...right];
    }
    return parts.map((p) => p.padStart(4, "0")).join(":");
}

/**
 * IPv6 Helper: Converts generic IPv6 string to BigInt
 */
function ipv6ToBigInt(ip: string): bigint {
    const fullIp = expandIpV6(ip);
    const parts = fullIp.split(":");
    let bigInt = BigInt(0);
    for (const part of parts) {
        bigInt = (bigInt << BigInt(16)) + BigInt(parseInt(part, 16));
    }
    return bigInt;
}

/**
 * IPv6 Helper: Converts BigInt to generic IPv6 string
 */
function bigIntToIpV6(bigInt: bigint): string {
    const parts = [];
    for (let i = 0; i < 8; i++) {
        const part = (bigInt >> BigInt((7 - i) * 16)) & BigInt(0xffff);
        parts.push(part.toString(16));
    }
    // Simple compression: remove leading zeros (standard doesn't force ::, but we can do simpler representation)
    // Full compression for display is complex, we will just return simplified
    return parts.join(":");
}

function getIpV6Type(
    bigInt: bigint,
):
    | "Public"
    | "Private"
    | "Loopback"
    | "Multicast"
    | "Link-Local"
    | "Unique Local"
    | "Global Unicast"
    | "Reserved" {
    // Loopback: ::1 (1)
    if (bigInt === BigInt(1)) return "Loopback";
    if (bigInt === BigInt(0)) return "Reserved"; // Unspecified

    const high16 = Number((bigInt >> BigInt(112)) & BigInt(0xffff));
    const high10 = Number((bigInt >> BigInt(118)) & BigInt(0x3ff)); // Top 10 bits
    const high8 = Number((bigInt >> BigInt(120)) & BigInt(0xff)); // Top 8 bits

    // Multicast: ff00::/8 (First 8 bits are 1111 1111 = 0xff)
    if (high8 === 0xff) return "Multicast";

    // Link-Local: fe80::/10 (1111 1110 10 = 0xfe8)
    if (high10 === 0x27e) return "Link-Local"; // fe80 >> 6 = 0x3fa? No. fe80 is 1111 1110 1000 0000. Top 10 bits: 1111 1110 10 -> 0x3fa.
    // Wait, let's look at hex directly
    // fe80 = 1111111010000000.  Top 10 bits: 1111111010 = 1018.
    // Let's use simpler ranges.

    // fe80::/10 -> First 10 bits 1111 1110 10.
    // fe80 to febf.
    if (high16 >= 0xfe80 && high16 <= 0xfebf) return "Link-Local";

    // Unique Local: fc00::/7 (1111 110x) -> fc00 - fdff
    if ((high16 & 0xfe00) === 0xfc00) return "Unique Local";

    // Global Unicast: 2000::/3 (001) -> 2000 - 3fff.
    if ((high16 & 0xe000) === 0x2000) return "Global Unicast";

    return "Public"; // Fallback
}

/**
 * Calculates detailed subnet information for a given IP (v4 or v6) and CIDR.
 * Defaults to IPv4 if type checks pass, otherwise checks IPv6.
 */
export function calculateSubnet(ip: string, cidr: number): SubnetInfo | null {
    if (isValidIp(ip) && isValidCidr(cidr)) {
        return calculateSubnetV4(ip, cidr);
    }

    if (isValidIpV6(ip) && isValidCidrV6(cidr)) {
        return calculateSubnetV6(ip, cidr);
    }

    return null;
}

function calculateSubnetV4(ip: string, cidr: number): SubnetInfo {
    const ipLong = ipToLong(ip);
    const subnetMaskLong = cidrToSubnetMask(cidr);
    const networkAddressLong = (ipLong & subnetMaskLong) >>> 0;
    const wildcardMaskLong = ~subnetMaskLong >>> 0;
    const broadcastAddressLong = (networkAddressLong | wildcardMaskLong) >>> 0;

    let firstHostLong = (networkAddressLong + 1) >>> 0;
    let lastHostLong = (broadcastAddressLong - 1) >>> 0;

    let totalHosts = 0;
    let usableHosts = 0;

    // Determine hosts based on CIDR
    if (cidr === 32) {
        firstHostLong = networkAddressLong;
        lastHostLong = networkAddressLong;
        totalHosts = 1;
        usableHosts = 1;
    } else if (cidr === 31) {
        firstHostLong = networkAddressLong;
        lastHostLong = broadcastAddressLong;
        totalHosts = 2;
        usableHosts = 2;
    } else {
        totalHosts = Math.pow(2, 32 - cidr);
        usableHosts = totalHosts - 2;
    }

    // Binary representations
    const binaryIp = ipToBinary(ip);
    const binarySubnetMask = ipToBinary(longToIp(subnetMaskLong));

    // IP Class & Type
    const firstOctet = parseInt(ip.split(".")[0] || "0", 10);
    const ipClass = getIpClass(firstOctet);
    const ipType = getIpType(ipLong);

    return {
        ipVersion: 4,
        ipAddress: ip,
        subnetMask: longToIp(subnetMaskLong),
        cidr: cidr,
        networkAddress: longToIp(networkAddressLong),
        broadcastAddress: longToIp(broadcastAddressLong),
        firstHost: longToIp(firstHostLong),
        lastHost: longToIp(lastHostLong),
        totalHosts: totalHosts.toLocaleString(),
        usableHosts: usableHosts.toLocaleString(),
        wildcardMask: longToIp(wildcardMaskLong),
        binaryIp: binaryIp,
        binarySubnetMask: binarySubnetMask,
        ipClass: ipClass,
        ipType: ipType,
    };
}

function calculateSubnetV6(ip: string, cidr: number): SubnetInfo {
    const bigIntIp = ipv6ToBigInt(ip);

    // Mask logic for 128 bit
    const totalBits = BigInt(128);
    const cidrBig = BigInt(cidr);
    const shift = totalBits - cidrBig;

    const mask = (BigInt(1) << shift) - BigInt(1); // All 1s in host part
    const networkMask = ~mask & ((BigInt(1) << totalBits) - BigInt(1)); // All 1s in network part

    const networkAddressBig = bigIntIp & networkMask;
    const lastHostBig = networkAddressBig | mask;

    // Hosts
    let totalHostsBig = BigInt(0);
    if (cidr === 128) {
        totalHostsBig = BigInt(1);
    } else {
        totalHostsBig = BigInt(1) << (totalBits - cidrBig);
    }

    const usableHostsBig = totalHostsBig; // IPv6 concept of usable hosts is loosely defined compared to v4 broadcast/network overhead, often just total

    // Format
    const networkAddress = bigIntToIpV6(networkAddressBig);
    const firstHost = bigIntToIpV6(networkAddressBig); // Usually same as network for subnet router anycast etc, but colloquially range start
    const lastHost = bigIntToIpV6(lastHostBig);

    const ipType = getIpV6Type(bigIntIp);

    // Shorten hosts for display if crazy large
    const totalHostsStr =
        totalHostsBig > BigInt("18446744073709551615")
            ? "> 18 Quintillion"
            : totalHostsBig.toString();

    const usableHostsStr =
        usableHostsBig > BigInt("18446744073709551615")
            ? "> 18 Quintillion"
            : usableHostsBig.toString();

    // Binary IP (just show partial or full?) Full is 128 chars.
    // Let's show first 16 chars... or maybe groups
    // Actually existing UI expects a string.
    const binaryIp = bigIntIp.toString(2).padStart(128, "0");
    // Format binary to groups of 16 for readability?
    const binaryIpFormatted = binaryIp.match(/.{1,16}/g)?.join(" ") || binaryIp;

    return {
        ipVersion: 6,
        ipAddress: ip,
        cidr: cidr,
        networkAddress: networkAddress,
        firstHost: firstHost,
        lastHost: lastHost,
        totalHosts: totalHostsStr,
        usableHosts: usableHostsStr,
        ipType: ipType,
        binaryIp: binaryIpFormatted,
        // no subnet mask in standard v4 sense usually, just prefix length
    };
}
