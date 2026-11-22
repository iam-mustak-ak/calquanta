"use client";

import {
    binaryToText,
    convertBase,
    textToBinary,
} from "@workspace/computing-engines";
import {
    ArrowLeft,
    ArrowRightLeft,
    Binary,
    Copy,
    Hash,
    Type,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

export function BinaryConverter() {
    const [mode, setMode] = useState<"text" | "number">("text"); // 'text' or 'number'

    // Text Mode State
    const [textInput, setTextInput] = useState("");
    const [isBinaryToText, setIsBinaryToText] = useState(false);

    // Number Mode State
    const [numberValues, setNumberValues] = useState({
        input: "",
        fromBase: 10,
        toBase: 2,
    });

    const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

    // Text Conversion Logic
    const textOutput = useMemo(() => {
        if (!textInput) return "";
        if (isBinaryToText) {
            // Binary -> Text
            try {
                // simple validation
                const clean = textInput.replace(/\s/g, "");
                if (/^[01]+$/.test(clean) || clean === "") {
                    return binaryToText(textInput);
                } else {
                    return "Invalid binary input";
                }
            } catch (e) {
                return "Error converting";
            }
        } else {
            // Text -> Binary
            return textToBinary(textInput);
        }
    }, [textInput, isBinaryToText]);

    // Number Conversion Logic
    const numberOutput = useMemo(() => {
        const { input, fromBase, toBase } = numberValues;
        if (!input) return "";

        return convertBase(input, fromBase, toBase);
    }, [numberValues]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel("copied");
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    const bases = [
        { value: 2, label: "Binary (2)" },
        { value: 8, label: "Octal (8)" },
        { value: 10, label: "Decimal (10)" },
        { value: 16, label: "Hexadecimal (16)" },
    ];

    const handleSwapNumberBases = () => {
        setNumberValues((prev) => ({
            ...prev,
            fromBase: prev.toBase,
            toBase: prev.fromBase,
            input:
                numberOutput &&
                numberOutput !== "Error" &&
                !numberOutput.startsWith("Invalid")
                    ? numberOutput
                    : prev.input,
        }));
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                    Binary Converter: Text to Binary, Decimal and Hex
                </h1>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                    Translate text to binary code, or convert numbers between
                    decimal, hexadecimal, octal, and binary formats.
                </p>
            </header>

            {/* Mode Toggle */}
            <div className="flex justify-center md:justify-start mb-8">
                <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-lg inline-flex">
                    <button
                        onClick={() => setMode("text")}
                        className={`px-4 py-2 text-sm font-bold rounded-md transition-all flex items-center gap-2 ${
                            mode === "text"
                                ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <Type className="w-4 h-4" /> Text Translation
                    </button>
                    <button
                        onClick={() => setMode("number")}
                        className={`px-4 py-2 text-sm font-bold rounded-md transition-all flex items-center gap-2 ${
                            mode === "number"
                                ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <Hash className="w-4 h-4" /> Number Base
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8">
                {mode === "text" ? (
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Binary className="w-5 h-5 text-brand" />
                                {isBinaryToText
                                    ? "Binary to Text"
                                    : "Text to Binary"}
                            </h2>
                            <button
                                onClick={() => {
                                    setIsBinaryToText(!isBinaryToText);
                                    setTextInput("");
                                }}
                                className="text-sm font-bold text-brand hover:text-brand/80 flex items-center gap-1 bg-brand/10 px-3 py-1.5 rounded-lg transition-colors"
                            >
                                <ArrowRightLeft className="w-4 h-4" /> Swap
                                Direction
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    {isBinaryToText
                                        ? "Binary Input"
                                        : "Text Input"}
                                </label>
                                <textarea
                                    value={textInput}
                                    onChange={(e) =>
                                        setTextInput(e.target.value)
                                    }
                                    placeholder={
                                        isBinaryToText
                                            ? "01001000 01100101 01101100 01101100 01101111"
                                            : "Type something..."
                                    }
                                    className="w-full h-40 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-mono resize-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                                    <span>
                                        {isBinaryToText
                                            ? "Text Output"
                                            : "Binary Output"}
                                    </span>
                                    {textOutput && (
                                        <button
                                            onClick={() =>
                                                copyToClipboard(textOutput)
                                            }
                                            className="text-brand hover:text-brand/80 flex items-center gap-1 text-[10px]"
                                        >
                                            {copiedLabel ? (
                                                "Copied!"
                                            ) : (
                                                <>
                                                    <Copy className="w-3 h-3" />{" "}
                                                    Copy
                                                </>
                                            )}
                                        </button>
                                    )}
                                </label>
                                <div className="w-full h-40 p-4 bg-slate-100 dark:bg-slate-950/50 rounded-lg text-slate-700 dark:text-slate-300 font-mono break-all overflow-y-auto border border-slate-200 dark:border-slate-800">
                                    {textOutput || (
                                        <span className="text-slate-400 italic">
                                            Result will appear here...
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Hash className="w-5 h-5 text-brand" />
                                Base Converter
                            </h2>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSwapNumberBases}
                                    className="text-sm font-bold text-brand hover:text-brand/80 flex items-center gap-1 bg-brand/10 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    <ArrowRightLeft className="w-4 h-4" /> Swap
                                    Direction
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        From
                                    </label>
                                    <select
                                        value={numberValues.fromBase}
                                        onChange={(e) =>
                                            setNumberValues((p) => ({
                                                ...p,
                                                fromBase: Number(
                                                    e.target.value,
                                                ),
                                            }))
                                        }
                                        className="bg-slate-100 dark:bg-slate-800 border-none rounded px-2 py-0.5 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-brand"
                                    >
                                        {bases.map((b) => (
                                            <option
                                                key={b.value}
                                                value={b.value}
                                            >
                                                {b.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <input
                                    type="text"
                                    value={numberValues.input}
                                    onChange={(e) =>
                                        setNumberValues((p) => ({
                                            ...p,
                                            input: e.target.value,
                                        }))
                                    }
                                    placeholder={`Enter Base ${numberValues.fromBase} Number`}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-mono font-bold"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                        <span>To</span>
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <select
                                            value={numberValues.toBase}
                                            onChange={(e) =>
                                                setNumberValues((p) => ({
                                                    ...p,
                                                    toBase: Number(
                                                        e.target.value,
                                                    ),
                                                }))
                                            }
                                            className="bg-slate-100 dark:bg-slate-800 border-none rounded px-2 py-0.5 text-xs font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-brand"
                                        >
                                            {bases.map((b) => (
                                                <option
                                                    key={b.value}
                                                    value={b.value}
                                                >
                                                    {b.label}
                                                </option>
                                            ))}
                                        </select>
                                        {numberOutput && (
                                            <button
                                                onClick={() =>
                                                    copyToClipboard(
                                                        numberOutput,
                                                    )
                                                }
                                                className="text-brand hover:text-brand/80 flex items-center gap-1 text-[10px]"
                                            >
                                                {copiedLabel ? (
                                                    "Copied!"
                                                ) : (
                                                    <Copy className="w-3 h-3" />
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-950/50 rounded-lg text-slate-700 dark:text-slate-300 font-mono font-bold break-all border border-slate-200 dark:border-slate-800 min-h-12.5 flex items-center">
                                    {numberOutput || (
                                        <span className="text-slate-400 italic font-normal">
                                            Result...
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
