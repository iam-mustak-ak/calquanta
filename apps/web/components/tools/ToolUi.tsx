"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { localTodayIso } from "@/lib/date-utils";

const noopSubscribe = () => () => {};

/** The viewer's local date (YYYY-MM-DD). Null during server render so markup never mismatches. */
export function useToday(): string | null {
    return useSyncExternalStore(noopSubscribe, () => localTodayIso(), () => null);
}

export const INPUT_CLASS =
    "block min-h-11 min-w-0 w-full rounded-cq-md border border-cq-border-strong bg-cq-bg px-3.5 py-2.5 font-cq-sans text-cq-input text-cq-text outline-none hover:border-cq-text-muted focus-visible:border-cq-blue focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-0 focus-visible:outline-cq-blue";
export const LABEL_CLASS = "block space-y-1.5 text-cq-label text-cq-text";
export const CHECKBOX_CLASS = "size-5 shrink-0 accent-cq-blue";
export const BUTTON_CLASS =
    "cq-focus inline-flex min-h-9 items-center rounded-cq-md border border-cq-border-strong bg-cq-bg px-3 text-cq-small font-semibold text-cq-text transition-colors hover:border-cq-blue hover:text-cq-blue disabled:opacity-50";
export const PRIMARY_BUTTON_CLASS =
    "cq-focus inline-flex h-11 items-center rounded-cq-md bg-cq-blue px-5 text-cq-button text-cq-on-accent shadow-cq-xs hover:bg-cq-blue-hover disabled:opacity-50";

/** Page heading, intro and the two-column input / result layout used by every tool. */
export function ToolFrame({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
    return (
        <div className="cq-tool">
            <ToolHeader title={title} intro={intro} />
            {children}
        </div>
    );
}

/**
 * Heading block for the custom calculators: the page's single <h1>, the intro and
 * optional actions (such as Reset), inside the shared `cq-tool` frame.
 */
export function ToolHeader({ title, intro, actions }: { title: ReactNode; intro?: ReactNode; actions?: ReactNode }) {
    return (
        <header className="cq-tool-header">
            <div className="min-w-0">
                <h1 className="cq-tool-title">{title}</h1>
                {intro && <p className="cq-tool-intro">{intro}</p>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap gap-2 print:hidden">{actions}</div>}
        </header>
    );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <div className={`min-w-0 space-y-5 rounded-cq-lg border border-cq-border bg-cq-bg p-5 shadow-cq-xs sm:p-6 ${className}`}>
            {children}
        </div>
    );
}

export function ResultPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <div role="status" aria-live="polite" aria-atomic="true" className={`min-w-0 space-y-4 rounded-cq-lg border border-cq-blue/25 bg-cq-blue-subtle p-5 sm:p-6 ${className}`}>
            {children}
        </div>
    );
}

export function BigResult({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
    return (
        <div>
            <h2 className="text-cq-label text-cq-text-muted">{label}</h2>
            <p className="mt-1 break-words text-cq-h1 tabular-nums text-cq-navy">{value}</p>
            {note && <p className="mt-1 text-cq-small text-cq-text-muted">{note}</p>}
        </div>
    );
}

export function StatList({ items }: { items: { label: string; value: ReactNode }[] }) {
    return (
        <dl className="divide-y divide-cq-blue/15 border-t border-cq-blue/20 text-cq-small">
            {items.map((item) => (
                <div key={item.label} className="flex justify-between gap-4 py-2">
                    <dt className="text-cq-text-muted">{item.label}</dt>
                    <dd className="text-right font-semibold tabular-nums text-cq-text">{item.value}</dd>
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
            {hint && <span className="block text-cq-caption font-normal text-cq-text-muted">{hint}</span>}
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
            <legend className="mb-2 text-cq-label text-cq-text">{legend}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`cursor-pointer rounded-cq-md border px-3.5 py-2 text-cq-small font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cq-blue ${
                            value === option.value
                                ? "border-cq-blue bg-cq-blue text-cq-on-accent"
                                : "border-cq-border-strong bg-cq-bg text-cq-text hover:border-cq-blue"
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
