"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    BandwidthUnit,
    calculateTransferTime,
    convertBandwidth,
    formatTime,
} from "@workspace/computing-engines";
import {
    ArrowRight,
    Clock,
    HardDrive,
    RefreshCw,
    Wifi,
} from "@/components/content-icons";
import { useState } from "react";

const FILE_SIZE_PRESETS = [1, 10, 100];

export function BandwidthCalculator() {
    // Transfer Time State
    const [fileSize, setFileSize] = useState<string>("50");
    const [fileUnit, setFileUnit] = useState<BandwidthUnit>("gb");
    const [speed, setSpeed] = useState<string>("100");
    const [speedUnit, setSpeedUnit] = useState<BandwidthUnit>("mbps");

    // Speed Converter State
    const [convertValue, setConvertValue] = useState<string>("1");
    const [convertFrom, setConvertFrom] = useState<BandwidthUnit>("gbps");
    const [convertTo, setConvertTo] = useState<BandwidthUnit>("mb"); // MB/s usually

    // Data Converter State
    const [dataConvertValue, setDataConvertValue] = useState<string>("1");
    const [dataConvertFrom, setDataConvertFrom] = useState<BandwidthUnit>("gb");
    const [dataConvertTo, setDataConvertTo] = useState<BandwidthUnit>("mb");

    const size = Number(fileSize);
    const rate = Number(speed);
    const seconds = size > 0 && rate > 0 ? calculateTransferTime(size, fileUnit, rate, speedUnit) : NaN;
    const transferTime = Number.isFinite(seconds) ? formatTime(seconds) : null;

    const unitOptions: { value: BandwidthUnit; label: string }[] = [
        { value: "bps", label: "Bits per second (bps)" },
        { value: "kbps", label: "Kilobits per second (Kbps)" },
        { value: "mbps", label: "Megabits per second (Mbps)" },
        { value: "gbps", label: "Gigabits per second (Gbps)" },
        { value: "byte", label: "Bytes (B)" },
        { value: "kb", label: "Kilobytes (KB)" },
        { value: "mb", label: "Megabytes (MB)" },
        { value: "gb", label: "Gigabytes (GB)" },
        { value: "tb", label: "Terabytes (TB)" },
    ];

    const dataUnitOptions: { value: BandwidthUnit; label: string }[] = [
        { value: "byte", label: "Bytes (B)" },
        { value: "kb", label: "Kilobytes (KB)" },
        { value: "mb", label: "Megabytes (MB)" },
        { value: "gb", label: "Gigabytes (GB)" },
        { value: "tb", label: "Terabytes (TB)" },
    ];

    return (
        <div className="cq-tool">
            <ToolHeader
                title="Bandwidth and Download Time Calculator"
                intro="Calculate file download times and convert between different bandwidth units (Mbps, MB/s, GB, etc.)."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Download Time Calculator */}
                <div className="cq-tool-panel">
                    <h2 className="text-xl font-bold text-cq-text mb-6 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-brand" /> Download Time
                        Calculator
                    </h2>

                    <div className="space-y-6">
                        {/* File Size */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                <HardDrive className="w-4 h-4 text-brand" />{" "}
                                File Size
                            </label>
                            <div className="flex gap-4">
                                <input
                                    aria-label="File size"
                                    type="number"
                                    value={fileSize}
                                    onChange={(e) =>
                                        setFileSize(e.target.value)
                                    }
                                    className="cq-tool-input flex-1"
                                    placeholder="50"
                                />
                                <select
                                    aria-label="File size unit"
                                    value={fileUnit}
                                    onChange={(e) =>
                                        setFileUnit(
                                            e.target.value as BandwidthUnit,
                                        )
                                    }
                                    className="px-4 py-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand text-cq-text font-bold outline-none"
                                >
                                    <option value="mb">MB</option>
                                    <option value="gb">GB</option>
                                    <option value="tb">TB</option>
                                </select>
                            </div>
                            <div role="group" aria-label="File size presets" className="flex flex-wrap gap-2">
                                {FILE_SIZE_PRESETS.map((preset) => (
                                    <button
                                        key={preset}
                                        type="button"
                                        aria-pressed={fileUnit === "gb" && size === preset}
                                        onClick={() => { setFileSize(String(preset)); setFileUnit("gb"); }}
                                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand/10"
                                    >
                                        {preset} GB
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Internet Speed */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-bold text-cq-text uppercase tracking-wider">
                                <Wifi className="w-4 h-4 text-brand" /> Internet
                                Speed
                            </label>
                            <div className="flex gap-4">
                                <input
                                    aria-label="Internet speed"
                                    type="number"
                                    value={speed}
                                    onChange={(e) => setSpeed(e.target.value)}
                                    className="cq-tool-input flex-1"
                                    placeholder="100"
                                />
                                <select
                                    aria-label="Internet speed unit"
                                    value={speedUnit}
                                    onChange={(e) =>
                                        setSpeedUnit(
                                            e.target.value as BandwidthUnit,
                                        )
                                    }
                                    className="px-4 py-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand text-cq-text font-bold outline-none"
                                >
                                    <option value="kbps">Kbps</option>
                                    <option value="mbps">Mbps</option>
                                    <option value="gbps">Gbps</option>
                                    <option value="mb">MB/s</option>
                                </select>
                            </div>
                        </div>

                        <div role="status" className="border-t border-slate-100 pt-6 text-center">
                            <p className="mb-2 text-sm font-bold text-cq-text-muted">Estimated download time</p>
                            {transferTime ? (
                                <div className="text-4xl sm:text-5xl font-black text-brand">
                                    {transferTime}
                                </div>
                            ) : (
                                <p className="text-sm">Enter a file size and speed greater than zero.</p>
                            )}
                        </div>
                        <p className="text-sm text-cq-text-muted">
                            File sizes use 1,024 MB per GB. Actual downloads may take longer due to network overhead and changing speeds.
                        </p>
                    </div>
                </div>

                {/* Converters */}
                <div className="space-y-8">
                    {/* Speed Converter */}
                    <div className="cq-tool-panel">
                        <h2 className="text-xl font-bold text-cq-text mb-6 flex items-center gap-2">
                            <span className="bg-brand/10 p-2 rounded-lg">
                                <RefreshCw className="w-5 h-5 text-brand" />
                            </span>
                            Speed Converter
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="bandwidth-i-have" className="block text-sm font-bold text-cq-text uppercase tracking-wider mb-2">
                                    I have
                                </label>
                                <div className="flex gap-3">
                                    <input
 id="bandwidth-i-have"
                                        type="number"
                                        value={convertValue}
                                        onChange={(e) =>
                                            setConvertValue(e.target.value)
                                        }
                                        className="cq-tool-input flex-1"
                                        placeholder="1"
                                    />
                                    <select aria-label="Unit you have"
                                        value={convertFrom}
                                        onChange={(e) =>
                                            setConvertFrom(
                                                e.target.value as BandwidthUnit,
                                            )
                                        }
                                        className="w-1/2 px-4 py-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand text-cq-text font-bold outline-none"
                                    >
                                        {unitOptions.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="text-center text-slate-300">
                                <ArrowRight className="w-6 h-6 mx-auto rotate-90" />
                            </div>

                            <div>
                                <label htmlFor="bandwidth-i-want" className="block text-sm font-bold text-cq-text uppercase tracking-wider mb-2">
                                    I want
                                </label>
                                <div className="bg-brand/5 p-4 rounded-xl flex items-center justify-between">
                                    <span className="text-2xl font-black text-brand">
                                        {convertBandwidth(
                                            parseFloat(convertValue || "0"),
                                            convertFrom,
                                        )[convertTo]?.toLocaleString(
                                            undefined,
                                            {
                                                maximumFractionDigits: 6,
                                            },
                                        )}
                                    </span>
                                    <select
 id="bandwidth-i-want"
                                        value={convertTo}
                                        onChange={(e) =>
                                            setConvertTo(
                                                e.target.value as BandwidthUnit,
                                            )
                                        }
                                        className="bg-transparent text-right font-bold text-cq-text outline-none cursor-pointer"
                                    >
                                        {unitOptions.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label.split(" ")[0]}{" "}
                                                {/* Short label */}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data Unit Converter */}
                    <div className="cq-tool-panel">
                        <h2 className="text-xl font-bold text-cq-text mb-6 flex items-center gap-2">
                            <span className="bg-purple-100 p-2 rounded-lg">
                                <HardDrive className="w-5 h-5 text-purple-600" />
                            </span>
                            Data Unit Converter
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="bandwidth-i-have-2" className="block text-sm font-bold text-cq-text uppercase tracking-wider mb-2">
                                    I have
                                </label>
                                <div className="flex gap-3">
                                    <input
 id="bandwidth-i-have-2"
                                        type="number"
                                        value={dataConvertValue}
                                        onChange={(e) =>
                                            setDataConvertValue(e.target.value)
                                        }
                                        className="cq-tool-input flex-1"
                                        placeholder="1"
                                    />
                                    <select aria-label="Data unit you have"
                                        value={dataConvertFrom}
                                        onChange={(e) =>
                                            setDataConvertFrom(
                                                e.target.value as BandwidthUnit,
                                            )
                                        }
                                        className="w-1/2 px-4 py-3 bg-slate-100 border-none rounded-lg focus:ring-2 focus:ring-brand text-cq-text font-bold outline-none"
                                    >
                                        {dataUnitOptions.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="text-center text-slate-300">
                                <ArrowRight className="w-6 h-6 mx-auto rotate-90" />
                            </div>

                            <div>
                                <label htmlFor="bandwidth-i-want-2" className="block text-sm font-bold text-cq-text uppercase tracking-wider mb-2">
                                    I want
                                </label>
                                <div className="bg-purple-50 p-4 rounded-xl flex items-center justify-between">
                                    <span className="text-2xl font-black text-purple-600">
                                        {convertBandwidth(
                                            parseFloat(dataConvertValue || "0"),
                                            dataConvertFrom,
                                        )[dataConvertTo]?.toLocaleString(
                                            undefined,
                                            {
                                                maximumFractionDigits: 6,
                                            },
                                        )}
                                    </span>
                                    <select
 id="bandwidth-i-want-2"
                                        value={dataConvertTo}
                                        onChange={(e) =>
                                            setDataConvertTo(
                                                e.target.value as BandwidthUnit,
                                            )
                                        }
                                        className="bg-transparent text-right font-bold text-cq-text outline-none cursor-pointer"
                                    >
                                        {dataUnitOptions.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label.split(" ")[0]}{" "}
                                                {/* Short label */}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Info / Context */}
                    <div className="bg-slate-50 rounded-xl p-6 md:p-8 space-y-6">
                        <h3 className="text-lg font-bold text-cq-text mb-4">
                            Did you know?
                        </h3>
                        <ul className="space-y-4 text-cq-text-muted text-sm">
                            <li className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-600 font-bold">
                                    1
                                </div>
                                <p>
                                    Internet speeds are usually measured in{" "}
                                    <strong>bits</strong> (Mbps), while file
                                    sizes are in <strong>bytes</strong> (MB).
                                    There are 8 bits in 1 byte.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-green-600 font-bold">
                                    2
                                </div>
                                <p>
                                    A 1 Gbps connection typically downloads at
                                    around <strong>125 MB/s</strong> in ideal
                                    conditions.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0 text-purple-600 font-bold">
                                    3
                                </div>
                                <p>
                                    Real-world speeds are often lower than
                                    advertised due to network congestion, server
                                    limits, and Wi-Fi interference.
                                </p>
                            </li>
                        </ul>

                        <div className="cq-tool-tile mt-6">
                            <h4 className="font-bold text-cq-text mb-2">
                                Quick Reference
                            </h4>
                            <div className="grid grid-cols-2 gap-y-2 text-xs sm:text-sm">
                                <div className="text-cq-text-muted">1 Byte</div>
                                <div className="font-mono text-right">
                                    8 Bits
                                </div>
                                <div className="text-cq-text-muted">
                                    1 KB (Kilobyte)
                                </div>
                                <div className="font-mono text-right">
                                    1,024 Bytes
                                </div>
                                <div className="text-cq-text-muted">
                                    1 MB (Megabyte)
                                </div>
                                <div className="font-mono text-right">
                                    1,024 KB
                                </div>
                                <div className="text-cq-text-muted">
                                    1 GB (Gigabyte)
                                </div>
                                <div className="font-mono text-right">
                                    1,024 MB
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
