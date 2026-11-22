"use client";

import {
    AlertCircle,
    ArrowLeft,
    CalendarClock,
    CheckCircle2,
    ChevronDown,
    Clock,
    Code2,
    Copy,
    History,
    Info,
    RotateCcw,
    Sparkles,
    Terminal,
    Zap,
} from "@/components/content-icons";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
interface CronField {
    value: string;
    label: string;
    placeholder: string;
    min: number;
    max: number;
    hint: string;
}

interface ParsedCron {
    minute: string;
    hour: string;
    dayOfMonth: string;
    month: string;
    dayOfWeek: string;
}

interface ValidationResult {
    valid: boolean;
    errors: string[];
}

// ── Helpers ────────────────────────────────────────────────────────────────
const MONTH_NAMES = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const DOW_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function describeField(
    val: string,
    unit: string,
    names?: string[],
    offset = 0
): string {
    if (val === "*") return `every ${unit}`;
    if (val.startsWith("*/")) {
        const n = val.slice(2);
        return `every ${n} ${unit}s`;
    }
    if (val.includes(",")) {
        const parts = val.split(",").map((v) => {
            const n = parseInt(v.trim());
            return names ? names[n - offset] ?? v.trim() : v.trim();
        });
        return parts.join(", ");
    }
    if (val.includes("-")) {
        const rangeParts = val.split("-");
        const s = rangeParts[0] ?? "";
        const e = rangeParts[1] ?? "";
        const sn = names ? names[parseInt(s) - offset] ?? s : s;
        const en = names ? names[parseInt(e) - offset] ?? e : e;
        return `${sn}–${en}`;
    }
    if (val.includes("/")) {
        const slashParts = val.split("/");
        const r = slashParts[0] ?? "*";
        const step = slashParts[1] ?? "1";
        const base = r === "*" ? `every ${unit}` : `from ${unit} ${r}`;
        return `${base}, every ${step} ${unit}s`;
    }
    const n = parseInt(val);
    if (!isNaN(n) && names) return names[n - offset] ?? val;
    return val;
}

function humanReadable(parsed: ParsedCron): string {
    const { minute, hour, dayOfMonth, month, dayOfWeek } = parsed;

    const minuteDesc = describeField(minute, "minute");
    const hourDesc = describeField(hour, "hour");
    const domDesc = describeField(dayOfMonth, "day");
    const monthDesc = describeField(month, "month", MONTH_NAMES, 1);
    const dowDesc = describeField(dayOfWeek, "weekday", DOW_NAMES);

    // Common shorthands
    if (minute === "0" && hour === "0" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*")
        return "Every day at midnight (00:00)";
    if (minute === "0" && hour === "12" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*")
        return "Every day at noon (12:00)";
    if (minute === "*" && hour === "*" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*")
        return "Every minute";
    if (minute === "0" && hour === "*" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*")
        return "Every hour at minute 0";
    if (minute === "0" && hour === "0" && dayOfMonth === "*" && month === "*" && dayOfWeek === "1")
        return "Every Monday at midnight";
    if (minute === "0" && hour === "0" && dayOfMonth === "1" && month === "*" && dayOfWeek === "*")
        return "First day of every month at midnight";
    if (minute === "0" && hour === "0" && dayOfMonth === "1" && month === "1" && dayOfWeek === "*")
        return "Once a year: January 1st at midnight";

    const parts: string[] = [];
    parts.push(`At ${minuteDesc}`);
    if (hour !== "*") parts.push(`past ${hourDesc}`);
    if (dayOfMonth !== "*") parts.push(`on ${domDesc}`);
    if (month !== "*") parts.push(`in ${monthDesc}`);
    if (dayOfWeek !== "*") parts.push(`on ${dowDesc}`);

    return parts.join(", ");
}

function validateField(
    val: string,
    min: number,
    max: number,
    label: string
): string[] {
    const errors: string[] = [];
    if (!val || val.trim() === "") {
        errors.push(`${label} is required`);
        return errors;
    }
    if (val === "*" || val.startsWith("*/")) {
        if (val.startsWith("*/")) {
            const n = parseInt(val.slice(2));
            if (isNaN(n) || n < 1)
                errors.push(`${label}: step must be a positive integer`);
        }
        return errors;
    }
    // Split by comma, check each part
    const parts = val.split(",");
    for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.includes("-")) {
            const rangeParts = trimmed.split("-").map(Number);
            const s = rangeParts[0] ?? NaN;
            const e = rangeParts[1] ?? NaN;
            if (isNaN(s) || isNaN(e))
                errors.push(`${label}: invalid range "${trimmed}"`);
            else if (s < min || e > max || s > e)
                errors.push(
                    `${label}: range "${trimmed}" out of bounds [${min}-${max}]`
                );
        } else if (trimmed.includes("/")) {
            const slashParts = trimmed.split("/");
            const r = slashParts[0] ?? "*";
            const step = slashParts[1] ?? "";
            const stepN = parseInt(step);
            if (isNaN(stepN) || stepN < 1)
                errors.push(`${label}: invalid step "${step}"`);
            if (r !== "*") {
                const rN = parseInt(r);
                if (isNaN(rN) || rN < min || rN > max)
                    errors.push(
                        `${label}: base "${r}" out of bounds [${min}-${max}]`
                    );
            }
        } else {
            const n = parseInt(trimmed);
            if (isNaN(n) || n < min || n > max)
                errors.push(
                    `${label}: "${trimmed}" out of bounds [${min}-${max}]`
                );
        }
    }
    return errors;
}

function validateCron(parsed: ParsedCron): ValidationResult {
    const errors = [
        ...validateField(parsed.minute, 0, 59, "Minute"),
        ...validateField(parsed.hour, 0, 23, "Hour"),
        ...validateField(parsed.dayOfMonth, 1, 31, "Day of month"),
        ...validateField(parsed.month, 1, 12, "Month"),
        ...validateField(parsed.dayOfWeek, 0, 7, "Day of week"),
    ];
    return { valid: errors.length === 0, errors };
}

function parseCronString(expr: string): ParsedCron | null {
    const parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) return null;
    return {
        minute: parts[0] ?? "*",
        hour: parts[1] ?? "*",
        dayOfMonth: parts[2] ?? "*",
        month: parts[3] ?? "*",
        dayOfWeek: parts[4] ?? "*",
    };
}

function toCronExpression(parsed: ParsedCron): string {
    return `${parsed.minute} ${parsed.hour} ${parsed.dayOfMonth} ${parsed.month} ${parsed.dayOfWeek}`;
}

// ── Next Run Dates ─────────────────────────────────────────────────────────
function getNextRuns(parsed: ParsedCron, count = 5): Date[] {
    if (!validateCron(parsed).valid) return [];
    const results: Date[] = [];
    const now = new Date();
    let cursor = new Date(now.getTime() + 60_000); // start from next minute
    cursor.setSeconds(0, 0);
    let iterations = 0;

    while (results.length < count && iterations < 100_000) {
        iterations++;
        if (matchesCron(cursor, parsed)) {
            results.push(new Date(cursor));
        }
        cursor = new Date(cursor.getTime() + 60_000);
    }
    return results;
}

function matchesCron(date: Date, parsed: ParsedCron): boolean {
    const minMatch = matchField(date.getMinutes(), parsed.minute, 0, 59);
    const hourMatch = matchField(date.getHours(), parsed.hour, 0, 23);
    const monthMatch = matchField(date.getMonth() + 1, parsed.month, 1, 12);

    const domRestricted = parsed.dayOfMonth !== "*";
    const dowRestricted = parsed.dayOfWeek !== "*";

    const domMatch = matchField(date.getDate(), parsed.dayOfMonth, 1, 31);
    const dowMatch = matchField(date.getDay(), parsed.dayOfWeek, 0, 7);

    let dayMatch = true;
    if (domRestricted && dowRestricted) {
        dayMatch = domMatch || dowMatch;
    } else {
        dayMatch = domMatch && dowMatch;
    }

    return minMatch && hourMatch && monthMatch && dayMatch;
}

function matchField(value: number, expr: string, min: number, max: number): boolean {
    if (expr === "*") return true;
    if (expr.startsWith("*/")) {
        const step = parseInt(expr.slice(2));
        return (value - min) % step === 0;
    }
    const parts = expr.split(",");
    return parts.some((part) => {
        const trimmed = part.trim();
        if (trimmed.includes("-") && trimmed.includes("/")) {
            const slashParts = trimmed.split("/");
            const rangeStr = slashParts[0] ?? "";
            const stepStr = slashParts[1] ?? "1";
            const rangeParts = rangeStr.split("-").map(Number);
            const s = rangeParts[0] ?? 0;
            const e = rangeParts[1] ?? 0;
            const step = parseInt(stepStr);
            for (let i = s; i <= e; i += step)
                if (i === value) return true;
            return false;
        }
        if (trimmed.includes("-")) {
            const dashParts = trimmed.split("-").map(Number);
            const s = dashParts[0] ?? 0;
            const e = dashParts[1] ?? 0;
            return value >= s && value <= e;
        }
        if (trimmed.includes("/")) {
            const slashParts2 = trimmed.split("/");
            const base = slashParts2[0] ?? "*";
            const stepPart = slashParts2[1] ?? "1";
            const b = base === "*" ? min : parseInt(base);
            const s = parseInt(stepPart);
            for (let i = b; i <= max; i += s)
                if (i === value) return true;
            return false;
        }
        const n = parseInt(trimmed);
        // 7 = Sunday (same as 0)
        if (n === 7 && value === 0) return true;
        return n === value;
    });
}

function formatDate(d: Date): string {
    return d.toLocaleString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

// ── Preset Schedules ───────────────────────────────────────────────────────
const PRESETS = [
    { label: "Every Minute", expr: "* * * * *", icon: "⚡" },
    { label: "Every Hour", expr: "0 * * * *", icon: "🕐" },
    { label: "Every Day (Midnight)", expr: "0 0 * * *", icon: "🌙" },
    { label: "Every Day (Noon)", expr: "0 12 * * *", icon: "☀️" },
    { label: "Every Monday", expr: "0 9 * * 1", icon: "📅" },
    { label: "Every Weekday", expr: "0 9 * * 1-5", icon: "💼" },
    { label: "Every Weekend", expr: "0 9 * * 0,6", icon: "🏖️" },
    { label: "Monthly (1st)", expr: "0 0 1 * *", icon: "📆" },
    { label: "Quarterly", expr: "0 0 1 1,4,7,10 *", icon: "🗓️" },
    { label: "Annually (Jan 1st)", expr: "0 0 1 1 *", icon: "🎆" },
    { label: "Every 5 Minutes", expr: "*/5 * * * *", icon: "⏱️" },
    { label: "Every 15 Minutes", expr: "*/15 * * * *", icon: "⏳" },
];

// ── Main Component ─────────────────────────────────────────────────────────
export function CronJobScheduler() {
    const [activeTab, setActiveTab] = useState<"builder" | "expression">("builder");
    const [copied, setCopied] = useState(false);
    const [showPresets, setShowPresets] = useState(false);

    // Builder state
    const [fields, setFields] = useState<ParsedCron>({
        minute: "0",
        hour: "9",
        dayOfMonth: "*",
        month: "*",
        dayOfWeek: "*",
    });

    // Raw expression state (synced from builder)
    const [rawExpr, setRawExpr] = useState("0 9 * * *");
    const [exprError, setExprError] = useState<string | null>(null);

    const expression = useMemo(() => toCronExpression(fields), [fields]);

    const validation = useMemo(() => validateCron(fields), [fields]);

    const description = useMemo(() => {
        if (!validation.valid) return "Invalid expression";
        return humanReadable(fields);
    }, [fields, validation]);

    const nextRuns = useMemo(() => getNextRuns(fields), [fields]);

    const setField = useCallback(
        (key: keyof ParsedCron, value: string) => {
            setFields((prev) => {
                const next = { ...prev, [key]: value };
                setRawExpr(toCronExpression(next));
                return next;
            });
        },
        []
    );

    const applyPreset = useCallback((expr: string) => {
        const parsed = parseCronString(expr);
        if (parsed) {
            setFields(parsed);
            setRawExpr(expr);
            setExprError(null);
        }
        setShowPresets(false);
    }, []);

    const applyExpression = useCallback(() => {
        const parsed = parseCronString(rawExpr);
        if (!parsed) {
            setExprError("Expression must have exactly 5 fields (minute hour dom month dow)");
            return;
        }
        const v = validateCron(parsed);
        if (!v.valid) {
            setExprError(v.errors.join("; "));
            return;
        }
        setFields(parsed);
        setExprError(null);
    }, [rawExpr]);

    const handleReset = () => {
        setFields({ minute: "0", hour: "9", dayOfMonth: "*", month: "*", dayOfWeek: "*" });
        setRawExpr("0 9 * * *");
        setExprError(null);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(expression).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const cronFields: { key: keyof ParsedCron; field: CronField }[] = [
        { key: "minute",     field: { value: fields.minute, label: "Minute", placeholder: "0-59", min: 0, max: 59, hint: "0–59 · * · */n · a,b · a-b" } },
        { key: "hour",       field: { value: fields.hour, label: "Hour", placeholder: "0-23", min: 0, max: 23, hint: "0–23 · * · */n · a,b · a-b" } },
        { key: "dayOfMonth", field: { value: fields.dayOfMonth, label: "Day of Month", placeholder: "1-31", min: 1, max: 31, hint: "1–31 · * · */n · a,b · a-b" } },
        { key: "month",      field: { value: fields.month, label: "Month", placeholder: "1-12", min: 1, max: 12, hint: "1–12 · * · */n · a,b · a-b" } },
        { key: "dayOfWeek",  field: { value: fields.dayOfWeek, label: "Day of Week", placeholder: "0-7", min: 0, max: 7, hint: "0–7 (0=Sun,7=Sun) · * · */n · a,b · a-b" } },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header */}
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
                            Cron Expression{" "}
                            <span className="text-brand">Generator</span> &amp; Job Scheduler
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                            Build, validate, and understand cron expressions with a visual
                            field builder, human-readable descriptions, and next-run previews.
                        </p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl transition-all active:scale-95 text-sm"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </button>
                </div>
            </header>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* ── Left Panel ── */}
                <div className="lg:col-span-5 space-y-5">
                    {/* Tab switcher */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm">
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl mb-8">
                            <button
                                onClick={() => setActiveTab("builder")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    activeTab === "builder"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                <Sparkles className="w-4 h-4" />
                                Visual Builder
                            </button>
                            <button
                                onClick={() => setActiveTab("expression")}
                                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    activeTab === "expression"
                                        ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                }`}
                            >
                                <Code2 className="w-4 h-4" />
                                Raw Expression
                            </button>
                        </div>

                        {activeTab === "builder" ? (
                            <div className="space-y-5 animate-in fade-in slide-in-from-left-4">
                                {cronFields.map(({ key, field }) => (
                                    <div key={key} className="space-y-2">
                                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.18em]">
                                            {field.label}
                                            <span className="ml-2 text-slate-300 normal-case font-normal tracking-normal">
                                                ({field.min}–{field.max})
                                            </span>
                                        </label>
                                        <input
                                            id={`cron-field-${key}`}
                                            type="text"
                                            value={field.value}
                                            onChange={(e) => setField(key, e.target.value)}
                                            placeholder={field.placeholder}
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-4 px-5 outline-none transition-all font-mono font-bold text-xl"
                                        />
                                        <p className="text-[10px] font-mono text-slate-400 pl-1">
                                            {field.hint}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                                <div className="space-y-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.18em]">
                                        Cron Expression
                                    </label>
                                    <input
                                        id="cron-raw-expression"
                                        type="text"
                                        value={rawExpr}
                                        onChange={(e) => {
                                            setRawExpr(e.target.value);
                                            setExprError(null);
                                        }}
                                        placeholder="* * * * *"
                                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-brand rounded-xl py-5 px-5 outline-none transition-all font-mono font-bold text-2xl tracking-widest"
                                    />
                                    <p className="text-[11px] font-mono text-slate-400 pl-1">
                                        minute&nbsp;&nbsp;hour&nbsp;&nbsp;dom&nbsp;&nbsp;month&nbsp;&nbsp;dow
                                    </p>
                                </div>
                                {exprError && (
                                    <div className="flex items-start gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-500">
                                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                                        {exprError}
                                    </div>
                                )}
                                <button
                                    onClick={applyExpression}
                                    className="w-full py-4 bg-brand text-white font-bold rounded-xl hover:opacity-90 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    <Zap className="w-4 h-4" />
                                    Parse & Apply
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Presets dropdown */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
                        <button
                            onClick={() => setShowPresets((v) => !v)}
                            className="w-full flex items-center justify-between px-7 py-5 font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                            id="cron-presets-toggle"
                        >
                            <span className="flex items-center gap-2">
                                <CalendarClock className="w-4 h-4 text-brand" />
                                Common Presets
                            </span>
                            <ChevronDown
                                className={`w-4 h-4 transition-transform ${showPresets ? "rotate-180" : ""}`}
                            />
                        </button>
                        {showPresets && (
                            <div className="grid grid-cols-2 gap-2 px-5 pb-5 animate-in fade-in slide-in-from-top-2">
                                {PRESETS.map((p) => (
                                    <button
                                        key={p.expr}
                                        onClick={() => applyPreset(p.expr)}
                                        className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-brand/10 dark:hover:bg-brand/10 border border-slate-200 dark:border-slate-700 hover:border-brand/30 rounded-xl text-left transition-all group"
                                    >
                                        <span className="text-lg shrink-0">{p.icon}</span>
                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-brand transition-colors leading-tight">
                                            {p.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info card */}
                    <div className="bg-slate-900 rounded-3xl p-7 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-28 h-28 bg-brand/10 rounded-full translate-x-8 -translate-y-8 group-hover:scale-125 transition-transform duration-1000" />
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-white/10 p-3 rounded-2xl text-brand">
                                <Info className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">
                                    Cron Syntax
                                </h4>
                                <p className="text-slate-400 text-xs leading-relaxed">
                                    Use <code className="text-brand">*</code> for any value, <code className="text-brand">*/n</code> to repeat every n units,{" "}
                                    <code className="text-brand">a-b</code> for ranges, and <code className="text-brand">a,b</code> for lists.
                                    Day of week: 0 and 7 both represent Sunday.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Right Panel ── */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Expression badge + copy */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm">
                        <div className="flex items-start justify-between gap-4 mb-6">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                Generated Expression
                            </p>
                            <button
                                onClick={handleCopy}
                                id="cron-copy-button"
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    copied
                                        ? "bg-green-500/10 text-green-500 border border-green-500/20"
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand/10 hover:text-brand"
                                }`}
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle2 className="w-3 h-3" /> Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3 h-3" /> Copy
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="bg-slate-950 rounded-2xl px-6 py-5 mb-5 font-mono overflow-x-auto border border-slate-800">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-slate-600 text-xs ml-2">crontab</span>
                            </div>
                            <div className="flex items-center gap-3 text-brand text-2xl font-black tracking-widest">
                                <Terminal className="w-5 h-5 text-slate-600 shrink-0" />
                                <span>{expression}</span>
                            </div>
                        </div>

                        {/* Validation banner */}
                        {!validation.valid ? (
                            <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-red-500 mb-1">
                                        Invalid Expression
                                    </p>
                                    <ul className="text-xs text-red-400 space-y-0.5">
                                        {validation.errors.map((e, i) => (
                                            <li key={i}>• {e}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-start gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
                                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-black text-green-500 uppercase tracking-wider mb-1">
                                        Human Readable
                                    </p>
                                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Field breakdown */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 mb-6 uppercase tracking-wider">
                            <Clock className="w-4 h-4 text-brand" />
                            Field Breakdown
                        </h3>
                        <div className="grid grid-cols-5 gap-3">
                            {[
                                { label: "MIN", value: fields.minute, color: "bg-violet-500/10 text-violet-500" },
                                { label: "HR", value: fields.hour, color: "bg-blue-500/10 text-blue-500" },
                                { label: "DOM", value: fields.dayOfMonth, color: "bg-cyan-500/10 text-cyan-500" },
                                { label: "MON", value: fields.month, color: "bg-emerald-500/10 text-emerald-500" },
                                { label: "DOW", value: fields.dayOfWeek, color: "bg-orange-500/10 text-orange-500" },
                            ].map((seg) => (
                                <div
                                    key={seg.label}
                                    className={`rounded-2xl p-4 text-center ${seg.color.split(" ")[0]} border border-current/10`}
                                >
                                    <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${seg.color.split(" ")[1]}`}>
                                        {seg.label}
                                    </p>
                                    <p className={`text-xl font-black font-mono ${seg.color.split(" ")[1]}`}>
                                        {seg.value || "*"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next runs */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 mb-6 uppercase tracking-wider">
                            <History className="w-4 h-4 text-brand" />
                            Next 5 Scheduled Runs
                        </h3>
                        {nextRuns.length === 0 ? (
                            <div className="text-center py-8 text-slate-400 text-sm italic">
                                Fix the expression errors to preview next runs.
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {nextRuns.map((d, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-4 px-5 py-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl group hover:bg-brand/5 transition-colors"
                                    >
                                        <div className="w-7 h-7 rounded-xl bg-brand/10 flex items-center justify-center text-brand font-black text-xs shrink-0">
                                            {i + 1}
                                        </div>
                                        <span className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 group-hover:text-brand transition-colors">
                                            {formatDate(d)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Usage Examples */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-sm">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2 mb-6 uppercase tracking-wider">
                            <Terminal className="w-4 h-4 text-brand" />
                            Usage Examples
                        </h3>
                        <div className="space-y-3">
                            {[
                                {
                                    platform: "Linux Crontab",
                                    code: `${expression} /path/to/script.sh`,
                                },
                                {
                                    platform: "Node.js (node-cron)",
                                    code: `cron.schedule('${expression}', () => {\n  runTask();\n});`,
                                },
                                {
                                    platform: "GitHub Actions",
                                    code: `on:\n  schedule:\n    - cron: '${expression}'`,
                                },
                            ].map((ex) => (
                                <div key={ex.platform} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                                    <div className="bg-slate-100 dark:bg-slate-800 px-5 py-2.5">
                                        <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                                            {ex.platform}
                                        </span>
                                    </div>
                                    <pre className="bg-slate-950 px-5 py-4 text-xs font-mono text-green-400 overflow-x-auto">
                                        {ex.code}
                                    </pre>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
