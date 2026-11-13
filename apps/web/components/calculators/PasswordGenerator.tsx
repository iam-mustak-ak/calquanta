"use client";

import { ArrowLeft, Check, Copy, RefreshCw, ShieldCheck } from "@/components/content-icons";
import Link from "next/link";
import { useCallback, useState } from "react";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?";
const AMBIGUOUS = "0O1Il";

interface Options {
    length: number;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    excludeAmbiguous: boolean;
}

function generatePassword(opts: Options): string {
    let charset = "";
    if (opts.uppercase) charset += UPPERCASE;
    if (opts.lowercase) charset += LOWERCASE;
    if (opts.numbers) charset += NUMBERS;
    if (opts.symbols) charset += SYMBOLS;

    if (opts.excludeAmbiguous) {
        charset = charset
            .split("")
            .filter((c) => !AMBIGUOUS.includes(c))
            .join("");
    }

    if (!charset) return "";

    const array = new Uint32Array(opts.length);
    crypto.getRandomValues(array);
    return Array.from(array, (n) => charset[n % charset.length]).join("");
}

function getStrength(password: string, opts: Options): { score: number; label: string; color: string } {
    if (!password) return { score: 0, label: "None", color: "bg-slate-200" };

    let score = 0;
    if (opts.uppercase) score++;
    if (opts.lowercase) score++;
    if (opts.numbers) score++;
    if (opts.symbols) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (password.length >= 20) score++;

    if (score <= 2) return { score: 25, label: "Weak", color: "bg-red-500" };
    if (score <= 3) return { score: 50, label: "Fair", color: "bg-yellow-500" };
    if (score <= 5) return { score: 75, label: "Strong", color: "bg-brand" };
    return { score: 100, label: "Very Strong", color: "bg-green-500" };
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
    return (
        <label className="flex items-center justify-between cursor-pointer py-3 border-b border-slate-50 dark:border-slate-800 last:border-0 group">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-brand transition-colors">{label}</span>
            <div
                onClick={() => onChange(!checked)}
                className={`relative w-11 h-6 rounded-full transition-colors ${checked ? "bg-brand" : "bg-slate-200 dark:bg-slate-700"}`}
            >
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-5" : ""}`} />
            </div>
        </label>
    );
}

export function PasswordGenerator() {
    const [opts, setOpts] = useState<Options>({
        length: 16,
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: true,
        excludeAmbiguous: false,
    });

    // Generate only on user action; static HTML must never contain shared passwords.
    const [passwords, setPasswords] = useState<string[]>([]);
    const [copied, setCopied] = useState<number | null>(null);

    const generate = useCallback(() => {
        const newPasswords = Array.from({ length: 5 }, () => generatePassword(opts));
        setPasswords(newPasswords);
    }, [opts]);

    const copyToClipboard = async (text: string, idx: number) => {
        await navigator.clipboard.writeText(text);
        setCopied(idx);
        setTimeout(() => setCopied(null), 2000);
    };

    const update = (key: keyof Options, val: Options[keyof Options]) => {
        const activeOptions = { ...opts, [key]: val };
        const anyCharSelected = activeOptions.uppercase || activeOptions.lowercase || activeOptions.numbers || activeOptions.symbols;
        if (!anyCharSelected) return; // prevent all options off
        setOpts(activeOptions);
    };

    const strength = passwords[0] ? getStrength(passwords[0], opts) : { score: 0, label: "None", color: "bg-slate-200" };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                            Random Password Generator
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Generate cryptographically secure, random passwords with custom length and character sets.
                        </p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Settings Panel */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6 md:p-8 space-y-6">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                Length
                            </label>
                            <span className="px-3 py-1 bg-brand/10 text-brand rounded-lg font-black text-lg">
                                {opts.length}
                            </span>
                        </div>
                        <input
                            id="password-length"
                            type="range"
                            min="6"
                            max="64"
                            value={opts.length}
                            onChange={(e) => update("length", parseInt(e.target.value))}
                            className="w-full h-2 rounded-full appearance-none cursor-pointer accent-brand"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-1">
                            <span>6</span>
                            <span>64</span>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                            Character Types
                        </p>
                        <Toggle checked={opts.uppercase} onChange={(v) => update("uppercase", v)} label="Uppercase (A–Z)" />
                        <Toggle checked={opts.lowercase} onChange={(v) => update("lowercase", v)} label="Lowercase (a–z)" />
                        <Toggle checked={opts.numbers} onChange={(v) => update("numbers", v)} label="Numbers (0–9)" />
                        <Toggle checked={opts.symbols} onChange={(v) => update("symbols", v)} label="Symbols (!@#$...)" />
                    </div>

                    <div>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                            Options
                        </p>
                        <Toggle
                            checked={opts.excludeAmbiguous}
                            onChange={(v) => update("excludeAmbiguous", v)}
                            label="Exclude Ambiguous (0, O, 1, l)"
                        />
                    </div>

                    <button
                        onClick={generate}
                        className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                        <RefreshCw className="w-5 h-5" /> Generate New Passwords
                    </button>
                </div>

                {/* Passwords Panel */}
                <div className="lg:col-span-8 space-y-5">
                    {/* Strength Indicator */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-6">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-brand" />
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                    Password Strength
                                </span>
                            </div>
                            <span className={`text-sm font-black px-3 py-1 rounded-full text-white ${strength.color}`}>
                                {strength.label}
                            </span>
                        </div>
                        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${strength.color}`}
                                style={{ width: `${strength.score}%` }}
                            />
                        </div>
                    </div>

                    {/* Password List */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-50 dark:border-slate-800">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Generated Passwords — Click to copy
                            </p>
                        </div>
                        <div className="divide-y divide-slate-50 dark:divide-slate-800">
                            {passwords.length === 0 && <p className="px-6 py-6 text-slate-500">Choose your settings, then select Generate Passwords to create fresh passwords in your browser.</p>}
                            {passwords.map((pwd, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => copyToClipboard(pwd, idx)}
                                    className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group transition-colors"
                                >
                                    <span className="font-mono text-sm md:text-base text-slate-800 dark:text-slate-100 break-all pr-4">
                                        {pwd}
                                    </span>
                                    <div className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                                        copied === idx
                                            ? "bg-green-100 text-green-600"
                                            : "bg-slate-100 dark:bg-slate-700 text-slate-400 group-hover:bg-brand/10 group-hover:text-brand"
                                    }`}>
                                        {copied === idx ? (
                                            <Check className="w-4 h-4" />
                                        ) : (
                                            <Copy className="w-4 h-4" />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Security Note */}
                    <div className="bg-brand/5 dark:bg-brand/10 border border-brand/20 rounded-xl p-5">
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            <span className="font-bold text-brand">🔒 Security Note:</span> All passwords are generated
                            entirely in your browser using the Web Cryptography API (<code className="text-xs bg-slate-200 dark:bg-slate-700 px-1 rounded">crypto.getRandomValues</code>).
                            No passwords are ever sent to a server or stored anywhere.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
