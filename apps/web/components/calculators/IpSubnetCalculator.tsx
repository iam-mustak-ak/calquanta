"use client";

import {
    calculateSubnet,
    isValidIp,
    isValidIpV6,
    SubnetInfo,
} from "@workspace/computing-engines";
import {
    ArrowLeft,
    Calculator,
    Copy,
    Globe,
    Info,
    Network,
    RefreshCw,
} from "@/components/content-icons";
import Link from "next/link";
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                            IP Subnet Calculator: IPv4, IPv6 and CIDR
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Calculate network details, IP ranges, and usable
                            hosts from an IPv4 or IPv6 address and CIDR mask.
                        </p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Inputs */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-brand" />{" "}
                                Input
                            </h2>
                            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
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
                                            ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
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
                                            ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                    }`}
                                >
                                    IPv6
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Globe className="w-4 h-4 text-brand" />{" "}
                                    {ipVersion === 4 ? "IPv4" : "IPv6"} Address
                                </label>
                                <input
                                    type="text"
                                    value={ipAddress}
                                    onChange={(e) =>
                                        setIpAddress(e.target.value)
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold font-mono"
                                    placeholder={
                                        ipVersion === 4
                                            ? "192.168.1.1"
                                            : "2001:db8::1"
                                    }
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    <Network className="w-4 h-4 text-brand" />{" "}
                                    CIDR (Prefix Length)
                                </label>
                                <select
                                    value={cidr}
                                    onChange={(e) =>
                                        setCidr(parseInt(e.target.value, 10))
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold font-mono"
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
                                <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-lg text-red-600 dark:text-red-400 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border border-blue-100 dark:border-blue-900/30">
                        <h3 className="flex items-center gap-2 font-bold text-blue-700 dark:text-blue-300 mb-2">
                            <Info className="w-4 h-4" /> Quick Tip
                        </h3>
                        {ipVersion === 4 ? (
                            <p className="text-sm text-blue-600 dark:text-blue-400">
                                The most common subnet masks are /24 for home
                                networks (255.255.255.0) and /32 for single
                                hosts.
                            </p>
                        ) : (
                            <p className="text-sm text-blue-600 dark:text-blue-400">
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
                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                                <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <Network className="w-5 h-5 text-brand" />
                                        Network Details
                                        <span
                                            className={`ml-auto text-xs px-2 py-1 rounded-full border ${
                                                subnetInfo.ipType ===
                                                    "Public" ||
                                                subnetInfo.ipType ===
                                                    "Global Unicast"
                                                    ? "bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                                                    : "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800"
                                            }`}
                                        >
                                            {subnetInfo.ipType} IP
                                        </span>
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-slate-100 dark:border-slate-800">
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

                                        <div className="grid grid-cols-2 gap-4">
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
                                        <div className="grid grid-cols-2 gap-4">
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
                                <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                            Binary Representation
                                        </label>
                                        <div className="font-mono text-xs md:text-sm break-all space-y-2 max-h-40 overflow-y-auto">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-slate-500 font-bold">
                                                    IP Addr:
                                                </span>
                                                <span className="text-slate-700 dark:text-slate-300">
                                                    {subnetInfo.binaryIp}
                                                </span>
                                            </div>
                                            {subnetInfo.binarySubnetMask && (
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-slate-500 font-bold">
                                                        Subnet:
                                                    </span>
                                                    <span className="text-slate-700 dark:text-slate-300">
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
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 border-dashed text-slate-400 min-h-[400px]">
                            <Network className="w-16 h-16 mb-4 text-slate-200 dark:text-slate-800" />
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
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
        <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                {label}
            </label>
            <div className="flex items-center gap-2">
                <div
                    className={`font-mono font-bold text-lg ${
                        highlight
                            ? "text-brand"
                            : "text-slate-900 dark:text-white"
                    }`}
                >
                    {value}
                </div>
                {onCopy && (
                    <button
                        onClick={onCopy}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded flex items-center text-xs ml-2 text-brand"
                        title="Copy to clipboard"
                    >
                        {copiedLabel === label ? (
                            <span className="font-bold">Copied!</span>
                        ) : (
                            <Copy className="w-4 h-4 text-slate-400" />
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}
