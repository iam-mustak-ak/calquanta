"use client";

import { useMemo, useState } from "react";
import { BUTTON_CLASS, CHECKBOX_CLASS, CopyButton, INPUT_CLASS, Panel, Segmented, ToolFrame } from "@/components/tools/ToolUi";

export function encodeBase64(text: string, urlSafe: boolean) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    const encoded = btoa(binary);
    return urlSafe ? encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encoded;
}

export function decodeBase64(input: string) {
    let clean = input.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) throw new Error("Input contains characters that are not valid Base64.");
    clean = clean.replace(/=+$/, "");
    if (clean.length % 4 === 1) throw new Error("Input length is not valid Base64.");
    clean += "=".repeat((4 - (clean.length % 4)) % 4);
    const binary = atob(clean);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function Base64Tool() {
    const [mode, setMode] = useState<"encode" | "decode">("encode");
    const [input, setInput] = useState("Hello, CalQuanta! 👋");
    const [urlSafe, setUrlSafe] = useState(false);

    const { output, error } = useMemo(() => {
        if (!input) return { output: "", error: "" };
        try {
            return { output: mode === "encode" ? encodeBase64(input, urlSafe) : decodeBase64(input), error: "" };
        } catch (err) {
            const message = err instanceof TypeError ? "The decoded bytes are not valid UTF-8 text (this may be binary data such as an image)." : err instanceof Error ? err.message : String(err);
            return { output: "", error: message };
        }
    }, [input, mode, urlSafe]);

    const swap = () => {
        if (output) setInput(output);
        setMode(mode === "encode" ? "decode" : "encode");
    };

    return (
        <ToolFrame
            title="Base64 Encoder & Decoder"
            intro="Encode text to Base64 or decode Base64 back to text. Full UTF-8 support for emoji and accented characters, plus URL-safe Base64. Runs entirely in your browser."
        >
            <Panel>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <Segmented name="b64-mode" legend="Mode" value={mode} onChange={setMode} options={[{ value: "encode", label: "Encode" }, { value: "decode", label: "Decode" }]} />
                    <label className="flex items-center gap-2 text-sm font-semibold">
                        <input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} className={CHECKBOX_CLASS} disabled={mode === "decode"} />
                        URL-safe (- and _, no padding)
                    </label>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="b64-input" className="text-sm font-semibold">{mode === "encode" ? "Text" : "Base64"}</label>
                            <button type="button" className={BUTTON_CLASS} onClick={() => setInput("")} disabled={!input}>Clear</button>
                        </div>
                        <textarea id="b64-input" value={input} onChange={(e) => setInput(e.target.value)} rows={12} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <label htmlFor="b64-output" className="text-sm font-semibold">{mode === "encode" ? "Base64" : "Text"}</label>
                            <div className="flex gap-2">
                                <button type="button" className={BUTTON_CLASS} onClick={swap}>Swap ⇄</button>
                                <CopyButton text={output} />
                            </div>
                        </div>
                        <textarea id="b64-output" value={output} readOnly rows={12} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                </div>
                <p role="status" aria-live="polite" className={`text-sm ${error ? "font-semibold text-red-600" : "text-slate-500"}`}>
                    {error || (output ? `${input.length.toLocaleString("en-US")} → ${output.length.toLocaleString("en-US")} characters` : "")}
                </p>
            </Panel>
        </ToolFrame>
    );
}
