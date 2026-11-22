"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { analyzeText, formatDuration, READING_WPM, SPEAKING_WPM } from "@/lib/word-count";

const CHARACTER_LIMITS = [
    { label: "SEO title tag", limit: 60 },
    { label: "Meta description", limit: 160 },
    { label: "X (Twitter) post", limit: 280 },
    { label: "SMS message", limit: 160 },
];

const BUTTON_CLASS =
    "rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand hover:text-brand disabled:opacity-50 dark:border-slate-700 dark:text-slate-200";

const numberFormat = new Intl.NumberFormat("en-US");

export function WordCounter() {
    const [text, setText] = useState("");
    const [copied, setCopied] = useState(false);
    const deferredText = useDeferredValue(text);
    const stats = useMemo(() => analyzeText(deferredText), [deferredText]);

    const copyText = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    const primary = [
        { label: "Words", value: numberFormat.format(stats.words) },
        { label: "Characters", value: numberFormat.format(stats.characters) },
        { label: "Characters (no spaces)", value: numberFormat.format(stats.charactersNoSpaces) },
        { label: "Sentences", value: numberFormat.format(stats.sentences) },
        { label: "Paragraphs", value: numberFormat.format(stats.paragraphs) },
        { label: "Reading time", value: formatDuration(stats.readingSeconds) },
    ];

    const secondary = [
        { label: "Speaking time", value: formatDuration(stats.speakingSeconds) },
        { label: "Unique words", value: numberFormat.format(stats.uniqueWords) },
        { label: "Lines", value: numberFormat.format(stats.lines) },
        { label: "Avg. word length", value: `${stats.averageWordLength.toFixed(1)} chars` },
        { label: "Avg. words per sentence", value: stats.sentences ? (stats.words / stats.sentences).toFixed(1) : "0" },
        { label: "Longest word", value: stats.longestWord || "—" },
    ];

    return (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Word Counter</h1>
            <p className="mb-8 mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
                Count words, characters, sentences and paragraphs as you type. See reading time, speaking time and keyword density. Your text stays in your browser and is never uploaded.
            </p>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
                <div className="space-y-4">
                    <div role="status" aria-live="polite" aria-atomic="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {primary.map((item) => (
                            <div key={item.label} className="rounded-2xl border border-brand/30 bg-brand/5 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{item.label}</p>
                                <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{item.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <label htmlFor="word-counter-text" className="text-sm font-semibold">
                                Type or paste your text
                            </label>
                            <div className="flex gap-2">
                                <button type="button" onClick={copyText} disabled={!text} className={BUTTON_CLASS}>
                                    {copied ? "Copied" : "Copy"}
                                </button>
                                <button type="button" onClick={() => setText("")} disabled={!text} className={BUTTON_CLASS}>
                                    Clear
                                </button>
                            </div>
                        </div>
                        <textarea
                            id="word-counter-text"
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            placeholder="Start typing, or paste an essay, article or social post here…"
                            spellCheck
                            rows={14}
                            className="block min-h-72 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base leading-relaxed text-slate-900 focus:border-brand focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                    </div>
                </div>

                <aside className="space-y-4">
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                        <h2 className="text-base font-bold">Details</h2>
                        <dl className="mt-3 space-y-2 text-sm">
                            {secondary.map((item) => (
                                <div key={item.label} className="flex justify-between gap-4">
                                    <dt className="text-slate-600 dark:text-slate-400">{item.label}</dt>
                                    <dd className="truncate font-semibold text-slate-900 dark:text-white">{item.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-3 text-xs text-slate-500">
                            Reading at {READING_WPM} wpm; speaking at {SPEAKING_WPM} wpm.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                        <h2 className="text-base font-bold">Keyword density</h2>
                        {stats.keywords.length ? (
                            <ol className="mt-3 space-y-2 text-sm">
                                {stats.keywords.map((keyword) => (
                                    <li key={keyword.word} className="flex justify-between gap-4">
                                        <span className="truncate text-slate-700 dark:text-slate-300">{keyword.word}</span>
                                        <span className="shrink-0 font-semibold text-slate-900 dark:text-white">
                                            {keyword.count} · {keyword.density.toFixed(1)}%
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Your most-used words appear here. Common words like “the” and “and” are skipped.</p>
                        )}
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                        <h2 className="text-base font-bold">Character limits</h2>
                        <ul className="mt-3 space-y-3 text-sm">
                            {CHARACTER_LIMITS.map(({ label, limit }) => {
                                const over = stats.characters > limit;
                                return (
                                    <li key={label}>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-slate-600 dark:text-slate-400">{label}</span>
                                            <span className={`font-semibold ${over ? "text-red-600" : "text-slate-900 dark:text-white"}`}>
                                                {numberFormat.format(stats.characters)} / {limit}
                                            </span>
                                        </div>
                                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden="true">
                                            <div
                                                className={`h-full rounded-full ${over ? "bg-red-500" : "bg-brand"}`}
                                                style={{ width: `${Math.min(100, (stats.characters / limit) * 100)}%` }}
                                            />
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                </aside>
            </div>
        </div>
    );
}
