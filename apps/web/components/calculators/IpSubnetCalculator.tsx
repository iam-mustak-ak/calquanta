"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    calculateSubnet,
    isValidIp,
    isValidIpV6,
    SubnetInfo,
} from "@workspace/computing-engines";
import {
    Calculator,
    Copy,
    Globe,
    Info,
    Network,
    RefreshCw,
} from "@/components/content-icons";
import { useState } from "react";

export function IpSubnetCalculator() {
    const [ipVersion, setIpVersion] = useState<4 | 6>(4);
    const [ipAddress, setIpAddress] = useState<string>("192.168.1.1");
    const [cidr, setCidr] = useState<number>(24);
    const [subnetInfo, setSubnetInfo] = useState<SubnetInfo | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

    const handleCalculate = () => {
        setError(null);

        let valid = false;
        if (ipVersion === 4) {
            if (isValidIp(ipAddress)) valid = true;
            else setError("Invalid IPv4 Address format (e.g., 192.168.1.1)");
        } else {
            if (isValidIpV6(ipAddress)) valid = true;
            else setError("Invalid IPv6 Address format (e.g., 2001:db8::1)");
        }

        if (!valid) {
            setSubnetInfo(null);
            return;
        }

        const result = calculateSubnet(ipAddress, cidr);
        setSubnetInfo(result);
        if (!result) {
            setError("Calculation failed. Please check inputs.");
        }
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel(label);
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    const cidrOptions =
        ipVersion === 4
            ? Array.from({ length: 33 }, (_, i) => 32 - i)
            : Array.from({ length: 129 }, (_, i) => 128 - i);

    return (
        <div className="cq-tool">
            <ToolHeader
                title="IP Subnet Calculator: IPv4, IPv6 and CIDR"
                intro="Calculate network details, IP ranges, and usable hosts from an IPv4 or IPv6 address and CIDR mask."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Inputs */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="cq-tool-panel">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-cq-text flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-brand" />{" "}
                                Input
                            </h2>
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                <button
                                    onClick={() => {
                                        setIpVersion(4);
                                        setIpAddress("192.168.1.1");
                                        setCidr(24);
                                        setSubnetInfo(null);
                                        setError(null);
                                    }}
                                    className={`px-3 py-1 text-sm font-bold rounded-md transition-all ${
                                        ipVersion === 4
                                            ? "bg-white text-brand shadow-sm"
                                            : "text-cq-text-muted hover:text-cq-text"
                                    }`}
                                >
                                    IPv4
                                </button>
                                <button
                                    onClick={() => {
                                        setIpVersion(6);
                                        setIpAddress("2001:db8::1");
                                        setCidr(64);
                                        setSubnetInfo(null);
                                        setError(null);
                                    }}
                                    className={`px-3 py-1 text-sm font-bold rounded-md transition-all ${
                                        ipVersion === 6
                                            ? "bg-white text-brand shadow-sm"
                                            : "text-cq-text-muted hover:text-cq-text"
                                    }`}
                                >
                                    IPv6
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                    <Globe className="w-4 h-4 text-brand" />{" "}
                                    {ipVersion === 4 ? "IPv4" : "IPv6"} Address
                                </label>
                                <input aria-label={ipVersion === 4 ? "IPv4 address" : "IPv6 address"}
                                    type="text"
                                    value={ipAddress}
                                    onChange={(e) =>
                                        setIpAddress(e.target.value)
                                    }
                                    className="cq-tool-input font-mono"
                                    placeholder={
                                        ipVersion === 4
                                            ? "192.168.1.1"
                                            : "2001:db8::1"
                                    }
                                />
                            </div>

                            <div className="space-y-3">
                                <label htmlFor="ip-subnet-cidr-prefix-length" className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                    <Network className="w-4 h-4 text-brand" />{" "}
                                    CIDR (Prefix Length)
                                </label>
                                <select
 id="ip-subnet-cidr-prefix-length"
                                    value={cidr}
                                    onChange={(e) =>
                                        setCidr(parseInt(e.target.value, 10))
                                    }
                                    className="cq-tool-input font-mono"
                                >
                                    {cidrOptions.map((val) => (
                                        <option key={val} value={val}>
                                            /{val}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button
                                onClick={handleCalculate}
                                className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-brand/20 mt-4 flex items-center justify-center gap-2"
                            >
                                <RefreshCw className="w-5 h-5" /> Calculate
                            </button>

                            {error && (
                                <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                        <h3 className="flex items-center gap-2 font-bold text-blue-700 mb-2">
                            <Info className="w-4 h-4" /> Quick Tip
                        </h3>
                        {ipVersion === 4 ? (
                            <p className="text-sm text-blue-600">
                                The most common subnet masks are /24 for home
                                networks (255.255.255.0) and /32 for single
                                hosts.
                            </p>
                        ) : (
                            <p className="text-sm text-blue-600">
                                IPv6 standard subnet size is /64. Point-to-point
                                links often use /126 or /127.
                            </p>
                        )}
                    </div>
                </div>

                {/* Results */}
                <div className="lg:col-span-2">
                    {subnetInfo ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="cq-tool-panel overflow-hidden">
                                <div className="p-6 md:p-8 border-b border-slate-100">
                                    <h2 className="text-xl font-bold text-cq-text flex items-center gap-2">
                                        <Network className="w-5 h-5 text-brand" />
                                        Network Details
                                        <span
                                            className={`ml-auto text-xs px-2 py-1 rounded-full border ${
                                                subnetInfo.ipType ===
                                                    "Public" ||
                                                subnetInfo.ipType ===
                                                    "Global Unicast"
                                                    ? "bg-green-50 text-green-600 border-green-200"
                                                    : "bg-amber-50 text-amber-600 border-amber-200"
                                            }`}
                                        >
                                            {subnetInfo.ipType} IP
                                        </span>
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-slate-100">
                                    <div className="p-6 space-y-6">
                                        <ResultItem
                                            label="Network Address (Prefix)"
                                            value={subnetInfo.networkAddress}
                                            copiedLabel={copiedLabel}
                                            onCopy={() =>
                                                copyToClipboard(
                                                    subnetInfo.networkAddress,
                                                    "Network Address",
                                                )
                                            }
                                        />

                                        {subnetInfo.broadcastAddress && (
                                            <ResultItem
                                                label="Broadcast Address"
                                                value={
                                                    subnetInfo.broadcastAddress
                                                }
                                                copiedLabel={copiedLabel}
                                                onCopy={() =>
                                                    copyToClipboard(
                                                        subnetInfo.broadcastAddress!,
                                                        "Broadcast Address",
                                                    )
                                                }
                                            />
                                        )}

                                        <div className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-4">
                                            {subnetInfo.subnetMask && (
                                                <ResultItem
                                                    label="Subnet Mask"
                                                    value={
                                                        subnetInfo.subnetMask
                                                    }
                                                />
                                            )}
                                            {subnetInfo.wildcardMask && (
                                                <ResultItem
                                                    label="Wildcard Mask"
                                                    value={
                                                        subnetInfo.wildcardMask
                                                    }
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="p-6 space-y-6">
                                        <ResultItem
                                            label="Usable Host Range"
                                            value={`${subnetInfo.firstHost} - ${subnetInfo.lastHost}`}
                                            highlight
                                        />
                                        <div className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-4">
                                            <ResultItem
                                                label="Total Hosts"
                                                value={subnetInfo.totalHosts}
                                            />
                                            <ResultItem
                                                label="Usable Hosts"
                                                value={subnetInfo.usableHosts}
                                                highlight
                                            />
                                        </div>
                                        {subnetInfo.ipClass && (
                                            <ResultItem
                                                label="IP Class"
                                                value={`Class ${subnetInfo.ipClass}`}
                                            />
                                        )}
                                    </div>
                                </div>
                                <div className="p-6 border-t border-slate-100 bg-slate-50">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-cq-text-muted uppercase tracking-widest">
                                            Binary Representation
                                        </label>
                                        <div className="font-mono text-xs md:text-sm break-all space-y-2 max-h-40 overflow-y-auto">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-cq-text-muted font-bold">
                                                    IP Addr:
                                                </span>
                                                <span className="text-cq-text">
                                                    {subnetInfo.binaryIp}
                                                </span>
                                            </div>
                                            {subnetInfo.binarySubnetMask && (
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-cq-text-muted font-bold">
                                                        Subnet:
                                                    </span>
                                                    <span className="text-cq-text">
                                                        {
                                                            subnetInfo.binarySubnetMask
                                                        }
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="cq-tool-panel h-full flex flex-col items-center justify-center text-center border-dashed text-cq-text-muted min-h-[400px]">
                            <Network className="w-16 h-16 mb-4 text-slate-200" />
                            <h3 className="text-lg font-bold text-cq-text mb-2">
                                Ready to Calculate
                            </h3>
                            <p className="max-w-sm">
                                Enter an IP address and select a CIDR prefix to
                                see detailed network information.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function ResultItem({
    label,
    value,
    highlight = false,
    copiedLabel,
    onCopy,
}: {
    label: string;
    value: string;
    highlight?: boolean;
    copiedLabel?: string | null;
    onCopy?: () => void;
}) {
    return (
        <div className="relative group min-w-0">
            <p className="block text-xs font-bold text-cq-text-muted uppercase tracking-widest mb-1">
                {label}
            </p>
            <div className="flex min-w-0 items-center gap-2">
                <div
                    className={`min-w-0 [overflow-wrap:anywhere] font-mono font-bold text-lg ${
                        highlight
                            ? "text-brand"
                            : "text-cq-text"
                    }`}
                >
                    {value}
                </div>
                {onCopy && (
                    <button
                        onClick={onCopy}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded flex items-center text-xs ml-2 text-brand"
                        title="Copy to clipboard"
                    >
                        {copiedLabel === label ? (
                            <span className="font-bold">Copied!</span>
                        ) : (
                            <Copy className="w-4 h-4 text-cq-text-muted" />
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}
