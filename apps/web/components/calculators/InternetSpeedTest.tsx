"use client";

import { useEffect, useRef, useState } from "react";
import type { ConfigOptions, Results } from "@cloudflare/speedtest";

type Phase = "idle" | "latency" | "download" | "upload" | "done" | "error";

interface Snapshot {
    download?: number; // bits per second
    upload?: number;
    latency?: number; // ms
    jitter?: number | null;
    downLoadedLatency?: number;
    upLoadedLatency?: number;
    scores?: Record<string, { classificationName: string }>;
}

// Payload sizes grow until a request takes about a second, so slow links stop early
// and fast links still get a large enough sample.
const MEASUREMENTS: ConfigOptions["measurements"] = [
    { type: "latency", numPackets: 1 },
    { type: "download", bytes: 1e5, count: 1, bypassMinDuration: true },
    { type: "latency", numPackets: 20 },
    { type: "download", bytes: 1e5, count: 9 },
    { type: "download", bytes: 1e6, count: 8 },
    { type: "upload", bytes: 1e5, count: 8 },
    { type: "upload", bytes: 1e6, count: 6 },
    { type: "download", bytes: 1e7, count: 6 },
    { type: "upload", bytes: 1e7, count: 4 },
    { type: "download", bytes: 2.5e7, count: 4 },
    { type: "upload", bytes: 2.5e7, count: 4 },
    { type: "download", bytes: 1e8, count: 3 },
    { type: "upload", bytes: 5e7, count: 3 },
];

const PHASE_LABEL: Record<Phase, string> = {
    idle: "Ready to test",
    latency: "Measuring ping…",
    download: "Testing download speed…",
    upload: "Testing upload speed…",
    done: "Test complete",
    error: "Test failed",
};

const EXPERIENCES: { key: string; label: string }[] = [
    { key: "streaming", label: "Video streaming" },
    { key: "gaming", label: "Online gaming" },
    { key: "rtc", label: "Video calls" },
];

const RATING_CLASS: Record<string, string> = {
    bad: "text-red-600",
    poor: "text-orange-600",
    average: "text-amber-600",
    good: "text-green-600",
    great: "text-green-700 dark:text-green-500",
};

function formatMbps(bps: number | undefined) {
    if (bps === undefined) return "—";
    const mbps = bps / 1e6;
    return mbps >= 100 ? mbps.toFixed(0) : mbps >= 10 ? mbps.toFixed(1) : mbps.toFixed(2);
}

function formatMs(ms: number | null | undefined) {
    return ms === undefined || ms === null ? "—" : ms.toFixed(ms < 10 ? 1 : 0);
}

function snapshot(results: Results, finished: boolean): Snapshot {
    return {
        download: results.getDownloadBandwidth(),
        upload: results.getUploadBandwidth(),
        latency: results.getUnloadedLatency(),
        jitter: results.getUnloadedJitter(),
        downLoadedLatency: results.getDownLoadedLatency(),
        upLoadedLatency: results.getUpLoadedLatency(),
        scores: finished ? results.getScores() : undefined,
    };
}

export function InternetSpeedTest() {
    const [phase, setPhase] = useState<Phase>("idle");
    const [data, setData] = useState<Snapshot>({});
    const [error, setError] = useState("");
    const engineRef = useRef<{ pause(): void } | null>(null);

    useEffect(() => () => engineRef.current?.pause(), []);

    const running = phase === "latency" || phase === "download" || phase === "upload";

    const start = async () => {
        engineRef.current?.pause();
        setData({});
        setError("");
        setPhase("latency");
        try {
            const { default: SpeedTest } = await import("@cloudflare/speedtest");
            const engine = new SpeedTest({
                autoStart: false,
                measurements: MEASUREMENTS,
                logAimApiUrl: null, // Do not post results anywhere.
                abortTestDuration: 90_000,
            });
            engineRef.current = engine;
            engine.onPhaseChange = ({ measurement }) => {
                if (measurement.type === "latency" || measurement.type === "download" || measurement.type === "upload") {
                    setPhase(measurement.type);
                }
            };
            engine.onResultsChange = () => setData(snapshot(engine.results, false));
            engine.onFinish = (results) => {
                setData(snapshot(results, true));
                setPhase("done");
            };
            engine.onError = (message) => {
                // Individual failed requests are skipped; only fail when nothing was measured.
                if (engine.results.getDownloadBandwidth() === undefined && engine.results.getUnloadedLatency() === undefined) {
                    engine.pause();
                    setError(message || "The speed test server could not be reached.");
                    setPhase("error");
                }
            };
            engine.play();
        } catch (err) {
            setError(err instanceof Error ? err.message : "The speed test could not start.");
            setPhase("error");
        }
    };

    const stop = () => {
        engineRef.current?.pause();
        setPhase(data.download !== undefined ? "done" : "idle");
    };

    const gauges = [
        { label: "Download", value: formatMbps(data.download), unit: "Mbps", active: phase === "download" },
        { label: "Upload", value: formatMbps(data.upload), unit: "Mbps", active: phase === "upload" },
    ];

    const details = [
        { label: "Ping (idle latency)", value: `${formatMs(data.latency)} ms` },
        { label: "Jitter", value: `${formatMs(data.jitter)} ms` },
        { label: "Latency while downloading", value: `${formatMs(data.downLoadedLatency)} ms` },
        { label: "Latency while uploading", value: `${formatMs(data.upLoadedLatency)} ms` },
    ];

    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Internet Speed Test</h1>
            <p className="mb-8 mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
                Check your download speed, upload speed, ping and jitter in about 30 seconds. No app, no sign-up. Close other downloads and streams first for the most accurate result.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2" role="status" aria-live="polite" aria-atomic="true">
                    {gauges.map((gauge) => (
                        <div
                            key={gauge.label}
                            className={`rounded-2xl border p-6 text-center transition-colors ${gauge.active ? "border-brand bg-brand/10" : "border-brand/30 bg-brand/5"}`}
                        >
                            <p className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{gauge.label}</p>
                            <p className="mt-2 text-5xl font-extrabold tabular-nums text-slate-900 dark:text-white sm:text-6xl">{gauge.value}</p>
                            <p className="mt-1 text-sm font-semibold text-slate-500">{gauge.unit}</p>
                        </div>
                    ))}
                    <p className="sr-only">{PHASE_LABEL[phase]}</p>
                </div>

                <div className="mt-6 flex flex-col items-center gap-3">
                    {running ? (
                        <button type="button" onClick={stop} className="rounded-full border border-slate-300 px-8 py-3 font-bold text-slate-700 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200">
                            Stop test
                        </button>
                    ) : (
                        <button type="button" onClick={start} className="rounded-full bg-brand px-10 py-3 text-lg font-bold text-white shadow-lg shadow-brand/20 hover:bg-brand/90">
                            {phase === "idle" ? "Start speed test" : "Test again"}
                        </button>
                    )}
                    <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400" aria-hidden="true">
                        {running && <span className="size-2 animate-pulse rounded-full bg-brand" />}
                        {PHASE_LABEL[phase]}
                    </p>
                    {phase === "error" && (
                        <p className="max-w-md text-center text-sm text-red-600">
                            {error} Check your connection, disable any ad or content blocker for this page, and try again.
                        </p>
                    )}
                </div>

                <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 md:grid-cols-2">
                    <section>
                        <h2 className="text-base font-bold">Latency</h2>
                        <dl className="mt-3 space-y-2 text-sm">
                            {details.map((item) => (
                                <div key={item.label} className="flex justify-between gap-4">
                                    <dt className="text-slate-600 dark:text-slate-400">{item.label}</dt>
                                    <dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{item.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                    <section>
                        <h2 className="text-base font-bold">What your connection can handle</h2>
                        {data.scores ? (
                            <dl className="mt-3 space-y-2 text-sm">
                                {EXPERIENCES.map(({ key, label }) => {
                                    const rating = data.scores?.[key]?.classificationName ?? "—";
                                    return (
                                        <div key={key} className="flex justify-between gap-4">
                                            <dt className="text-slate-600 dark:text-slate-400">{label}</dt>
                                            <dd className={`font-semibold capitalize ${RATING_CLASS[rating] ?? ""}`}>{rating}</dd>
                                        </div>
                                    );
                                })}
                            </dl>
                        ) : (
                            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                                Ratings for streaming, gaming and video calls appear when the test finishes.
                            </p>
                        )}
                    </section>
                </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
                Measured against the nearest Cloudflare server using Cloudflare&apos;s open-source speed test engine. CalQuanta does not store your results. A test uses about 20 MB of data on a slow connection and up to about 800 MB on a gigabit connection.
            </p>
        </div>
    );
}
