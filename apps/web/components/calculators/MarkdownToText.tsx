"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { BUTTON_CLASS, CHECKBOX_CLASS, CopyButton, INPUT_CLASS, Panel, ToolFrame } from "@/components/tools/ToolUi";
import { SAMPLE_MARKDOWN, markdownToText } from "@/lib/markdown";

export function MarkdownToText() {
    const [markdown, setMarkdown] = useState(SAMPLE_MARKDOWN);
    const [keepListMarkers, setKeepListMarkers] = useState(true);
    const [includeLinkUrls, setIncludeLinkUrls] = useState(false);
    const deferred = useDeferredValue(markdown);
    const text = useMemo(() => markdownToText(deferred, { keepListMarkers, includeLinkUrls }), [deferred, keepListMarkers, includeLinkUrls]);
    const words = text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;

    return (
        <ToolFrame
            title="Markdown to Text Converter"
            intro="Strip Markdown formatting and get clean, readable plain text. Removes headings, bold, links, images and code fences while keeping lists and tables readable."
        >
            <Panel>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                    <label className="flex items-center gap-2"><input type="checkbox" checked={keepListMarkers} onChange={(e) => setKeepListMarkers(e.target.checked)} className={CHECKBOX_CLASS} /> Keep list bullets and numbers</label>
                    <label className="flex items-center gap-2"><input type="checkbox" checked={includeLinkUrls} onChange={(e) => setIncludeLinkUrls(e.target.checked)} className={CHECKBOX_CLASS} /> Show link URLs in brackets</label>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="mdt-input" className="text-sm font-semibold">Markdown</label>
                            <button type="button" className={BUTTON_CLASS} onClick={() => setMarkdown("")} disabled={!markdown}>Clear</button>
                        </div>
                        <textarea id="mdt-input" value={markdown} onChange={(e) => setMarkdown(e.target.value)} rows={22} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="mdt-output" className="text-sm font-semibold">Plain text</label>
                            <CopyButton text={text} />
                        </div>
                        <textarea id="mdt-output" value={text} readOnly rows={22} className={`${INPUT_CLASS} resize-y text-sm`} />
                    </div>
                </div>
                <p className="text-sm text-slate-500" role="status" aria-live="polite">
                    {words.toLocaleString("en-US")} words · {text.length.toLocaleString("en-US")} characters
                </p>
            </Panel>
        </ToolFrame>
    );
}
