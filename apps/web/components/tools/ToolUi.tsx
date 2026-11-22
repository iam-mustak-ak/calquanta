"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { localTodayIso } from "@/lib/date-utils";

const noopSubscribe = () => () => {};

/** The viewer's local date (YYYY-MM-DD). Null during server render so markup never mismatches. */
export function useToday(): string | null {
    return useSyncExternalStore(noopSubscribe, () => localTodayIso(), () => null);
}

export const INPUT_CLASS =
    "block min-w-0 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-brand focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white";
export const LABEL_CLASS = "block space-y-2 text-sm font-semibold";
export const CHECKBOX_CLASS = "size-4 shrink-0 accent-brand";
export const BUTTON_CLASS =
    "rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand hover:text-brand disabled:opacity-50 dark:border-slate-700 dark:text-slate-200";
export const PRIMARY_BUTTON_CLASS =
    "rounded-xl bg-brand px-5 py-2.5 font-bold text-white shadow-sm hover:bg-brand/90 disabled:opacity-50";

/** Page heading, intro and the two-column input / result layout used by every tool. */
export function ToolFrame({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mb-8 mt-3 max-w-3xl text-slate-600 dark:text-slate-300">{intro}</p>
            {children}
        </div>
    );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <div className={`space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 sm:p-7 ${className}`}>
            {children}
        </div>
    );
}

export function ResultPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <div role="status" aria-live="polite" aria-atomic="true" className={`space-y-4 rounded-2xl border border-brand/30 bg-brand/5 p-5 sm:p-7 ${className}`}>
            {children}
        </div>
    );
}

export function BigResult({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
    return (
        <div>
            <h2 className="text-lg font-bold">{label}</h2>
            <p className="mt-1 break-words text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">{value}</p>
            {note && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{note}</p>}
        </div>
    );
}

export function StatList({ items }: { items: { label: string; value: ReactNode }[] }) {
    return (
        <dl className="space-y-2 border-t border-brand/20 pt-4 text-sm">
            {items.map((item) => (
                <div key={item.label} className="flex justify-between gap-4">
                    <dt className="text-slate-600 dark:text-slate-400">{item.label}</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900 dark:text-white">{item.value}</dd>
                </div>
            ))}
        </dl>
    );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
    return (
        <label className={LABEL_CLASS}>
            <span>{label}</span>
            {children}
            {hint && <span className="block text-xs font-normal text-slate-500">{hint}</span>}
        </label>
    );
}

export function NumberInput({
    value,
    onChange,
    min,
    max,
    step = "any",
    ...rest
}: {
    value: string;
    onChange: (value: string) => void;
    min?: number;
    max?: number;
    step?: string | number;
    placeholder?: string;
    "aria-label"?: string;
}) {
    return (
        <input
            type="number"
            inputMode="decimal"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(event) => onChange(event.target.value)}
            className={INPUT_CLASS}
            {...rest}
        />
    );
}

export function Segmented<T extends string>({
    name,
    value,
    options,
    onChange,
    legend,
}: {
    name: string;
    value: T;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
    legend: string;
}) {
    return (
        <fieldset>
            <legend className="mb-2 text-sm font-semibold">{legend}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                            value === option.value
                                ? "border-brand bg-brand text-white"
                                : "border-slate-200 text-slate-700 hover:border-brand dark:border-slate-700 dark:text-slate-200"
                        }`}
                    >
                        <input type="radio" name={name} className="sr-only" checked={value === option.value} onChange={() => onChange(option.value)} />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button
            type="button"
            disabled={!text}
            className={BUTTON_CLASS}
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(text);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                } catch {
                    setCopied(false);
                }
            }}
        >
            {copied ? "Copied" : label}
        </button>
    );
}

/** Parses a form value into a finite number, or null when blank/invalid. */
export function num(value: string): number | null {
    if (value.trim() === "") return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
}

export const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export function fmt(value: number, digits = 2) {
    return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}
