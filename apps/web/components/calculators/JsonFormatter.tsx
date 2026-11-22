"use client";

import { useMemo, useState } from "react";
import { BUTTON_CLASS, CHECKBOX_CLASS, CopyButton, INPUT_CLASS, Panel, Segmented, ToolFrame } from "@/components/tools/ToolUi";

const SAMPLE = '{"name":"CalQuanta","tools":["json formatter","unit converter"],"free":true,"version":2,"meta":{"tags":null}}';

function sortKeys(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(sortKeys);
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.keys(value as object).sort().map((key) => [key, sortKeys((value as Record<string, unknown>)[key])]));
    }
    return value;
}

/** Turns "...at position 42" from JSON.parse into a line and column. */
function locateError(text: string, message: string) {
    const match = /position (\d+)/.exec(message);
    if (!match) return message;
    const pos = Number(match[1]);
    const before = text.slice(0, pos);
    const line = before.split("\n").length;
    const column = pos - before.lastIndexOf("\n");
    return `${message.replace(/ in JSON at position \d+.*$/, "")} (line ${line}, column ${column})`;
}

export function JsonFormatter() {
    const [input, setInput] = useState(SAMPLE);
    const [indent, setIndent] = useState<"2" | "4" | "tab" | "min">("2");
    const [sort, setSort] = useState(false);

    const { output, error, stats } = useMemo(() => {
        if (!input.trim()) return { output: "", error: "", stats: "" };
        try {
            let value = JSON.parse(input);
            if (sort) value = sortKeys(value);
            const space = indent === "min" ? undefined : indent === "tab" ? "\t" : Number(indent);
            const out = JSON.stringify(value, null, space);
            return { output: out, error: "", stats: `Valid JSON · ${out.length.toLocaleString("en-US")} characters · ${out.split("\n").length} lines` };
        } catch (err) {
            return { output: "", error: locateError(input, err instanceof Error ? err.message : String(err)), stats: "" };
        }
    }, [input, indent, sort]);

    return (
        <ToolFrame
            title="JSON Formatter & Validator"
            intro="Paste JSON to beautify, validate or minify it. Errors show the exact line and column. Everything runs in your browser, so your data is never uploaded."
        >
            <Panel>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <Segmented
                        name="json-indent"
                        legend="Format"
                        value={indent}
                        onChange={setIndent}
                        options={[{ value: "2", label: "2 spaces" }, { value: "4", label: "4 spaces" }, { value: "tab", label: "Tabs" }, { value: "min", label: "Minify" }]}
                    />
                    <label className="flex items-center gap-2 text-sm font-semibold">
                        <input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} className={CHECKBOX_CLASS} />
                        Sort keys A–Z
                    </label>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="json-input" className="text-sm font-semibold">Input JSON</label>
                            <button type="button" className={BUTTON_CLASS} onClick={() => setInput("")} disabled={!input}>Clear</button>
                        </div>
                        <textarea id="json-input" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} rows={18} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="json-output" className="text-sm font-semibold">Output</label>
                            <CopyButton text={output} />
                        </div>
                        <textarea id="json-output" value={output} readOnly spellCheck={false} rows={18} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                </div>
                <p role="status" aria-live="polite" className={`text-sm font-semibold ${error ? "text-red-600" : "text-green-700 dark:text-green-500"}`}>
                    {error ? `Invalid JSON: ${error}` : stats}
                </p>
            </Panel>
        </ToolFrame>
    );
}
