"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CHECKBOX_CLASS, CopyButton, Field, INPUT_CLASS, NumberInput, PRIMARY_BUTTON_CLASS, Panel, Segmented, ToolFrame, num } from "@/components/tools/ToolUi";

function randomBytes(n: number) {
    return crypto.getRandomValues(new Uint8Array(n));
}

function toUuid(bytes: Uint8Array) {
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** RFC 9562 version 4: 122 random bits. */
export function uuidV4() {
    const b = randomBytes(16);
    b[6] = (b[6]! & 0x0f) | 0x40;
    b[8] = (b[8]! & 0x3f) | 0x80;
    return toUuid(b);
}

/** RFC 9562 version 7: 48-bit Unix millisecond timestamp, then random bits. Sorts by creation time. */
export function uuidV7(ms = Date.now()) {
    const b = randomBytes(16);
    for (let i = 0; i < 6; i++) b[i] = Math.floor(ms / 2 ** (8 * (5 - i))) & 0xff;
    b[6] = (b[6]! & 0x0f) | 0x70;
    b[8] = (b[8]! & 0x3f) | 0x80;
    return toUuid(b);
}

const subscribeNoop = () => () => {};

export function UuidGenerator() {
    const [version, setVersion] = useState<"4" | "7">("4");
    const [count, setCount] = useState("5");
    const [upper, setUpper] = useState(false);
    const [hyphens, setHyphens] = useState(true);
    const [braces, setBraces] = useState(false);
    const [seed, setSeed] = useState(0);
    // UUIDs are random, so they are created only in the browser to keep server and client markup identical.
    const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

    const n = Math.min(1000, Math.max(1, Math.floor(num(count) ?? 1)));
    const ids = useMemo(() => {
        if (!isClient) return [];
        void seed; // regenerate when the button is pressed
        return Array.from({ length: n }, () => (version === "4" ? uuidV4() : uuidV7()));
    }, [isClient, n, version, seed]);
    const generate = () => setSeed((value) => value + 1);

    const formatted = ids.map((id) => {
        let out = hyphens ? id : id.replace(/-/g, "");
        if (upper) out = out.toUpperCase();
        return braces ? `{${out}}` : out;
    });
    const text = formatted.join("\n");

    return (
        <ToolFrame
            title="UUID Generator"
            intro="Generate random UUIDs (GUIDs) instantly. Create version 4 random or version 7 time-ordered UUIDs in bulk, using your browser's cryptographically secure random generator."
        >
            <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
                <Panel>
                    <Segmented name="uuid-version" legend="Version" value={version} onChange={setVersion} options={[{ value: "4", label: "v4 random" }, { value: "7", label: "v7 time-ordered" }]} />
                    <Field label="How many (1–1,000)"><NumberInput value={count} onChange={setCount} min={1} max={1000} step={1} /></Field>
                    <div className="space-y-2 text-sm font-semibold">
                        <label className="flex items-center gap-2"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} className={CHECKBOX_CLASS} /> Uppercase</label>
                        <label className="flex items-center gap-2"><input type="checkbox" checked={hyphens} onChange={(e) => setHyphens(e.target.checked)} className={CHECKBOX_CLASS} /> Hyphens</label>
                        <label className="flex items-center gap-2"><input type="checkbox" checked={braces} onChange={(e) => setBraces(e.target.checked)} className={CHECKBOX_CLASS} /> Braces {"{ }"}</label>
                    </div>
                    <button type="button" onClick={generate} className={PRIMARY_BUTTON_CLASS}>Generate new UUIDs</button>
                </Panel>
                <Panel>
                    <div className="flex items-center justify-between">
                        <label htmlFor="uuid-output" className="text-sm font-semibold">{formatted.length} UUID{formatted.length === 1 ? "" : "s"}</label>
                        <CopyButton text={text} label="Copy all" />
                    </div>
                    <textarea id="uuid-output" readOnly value={text} rows={Math.min(16, Math.max(5, formatted.length))} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                </Panel>
            </div>
        </ToolFrame>
    );
}
