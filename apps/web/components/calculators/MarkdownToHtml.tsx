"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { BUTTON_CLASS, CHECKBOX_CLASS, CopyButton, INPUT_CLASS, Panel, Segmented, ToolFrame } from "@/components/tools/ToolUi";
import { SAMPLE_MARKDOWN, markdownToHtml } from "@/lib/markdown";

const PREVIEW_STYLE = `<style>body{font:15px/1.6 system-ui,sans-serif;color:#0f172a;margin:16px}pre{background:#f1f5f9;padding:12px;border-radius:8px;overflow:auto}code{font-family:ui-monospace,monospace}table{border-collapse:collapse}td,th{border:1px solid #cbd5e1;padding:4px 8px}blockquote{border-left:4px solid #cbd5e1;margin:0;padding-left:12px;color:#475569}img{max-width:100%}</style>`;

export function MarkdownToHtml() {
    const [markdown, setMarkdown] = useState(SAMPLE_MARKDOWN);
    const [breaks, setBreaks] = useState(false);
    const [fullDocument, setFullDocument] = useState(false);
    const [view, setView] = useState<"html" | "preview">("html");
    const deferred = useDeferredValue(markdown);

    const html = useMemo(() => markdownToHtml(deferred, { breaks, fullDocument, title: deferred.match(/^#\s+(.+)$/m)?.[1] }), [deferred, breaks, fullDocument]);
    const preview = useMemo(() => PREVIEW_STYLE + markdownToHtml(deferred, { breaks, fullDocument: false }), [deferred, breaks]);

    const download = () => {
        const url = URL.createObjectURL(new Blob([fullDocument ? html : markdownToHtml(markdown, { breaks, fullDocument: true })], { type: "text/html" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "markdown.html";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <ToolFrame
            title="Markdown to HTML Converter"
            intro="Convert Markdown to clean HTML as you type. Supports GitHub Flavored Markdown tables, task lists and strikethrough, with a live preview. Copy the HTML or download an .html file."
        >
            <Panel>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                    <label className="flex items-center gap-2"><input type="checkbox" checked={breaks} onChange={(e) => setBreaks(e.target.checked)} className={CHECKBOX_CLASS} /> Line breaks become &lt;br&gt;</label>
                    <label className="flex items-center gap-2"><input type="checkbox" checked={fullDocument} onChange={(e) => setFullDocument(e.target.checked)} className={CHECKBOX_CLASS} /> Full HTML document</label>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-2">
                        <div className="flex h-9 items-center justify-between">
                            <label htmlFor="md-input" className="text-sm font-semibold">Markdown</label>
                            <button type="button" className={BUTTON_CLASS} onClick={() => setMarkdown("")} disabled={!markdown}>Clear</button>
                        </div>
                        <textarea id="md-input" value={markdown} onChange={(e) => setMarkdown(e.target.value)} rows={22} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-end justify-between gap-2">
                            <Segmented name="md-view" legend="View" value={view} onChange={setView} options={[{ value: "html", label: "HTML" }, { value: "preview", label: "Preview" }]} />
                            <div className="flex gap-2">
                                <CopyButton text={html} label="Copy HTML" />
                                <button type="button" className={BUTTON_CLASS} onClick={download} disabled={!markdown}>Download</button>
                            </div>
                        </div>
                        {view === "html" ? (
                            <textarea aria-label="HTML output" value={html} readOnly rows={22} spellCheck={false} className={`${INPUT_CLASS} resize-y font-mono text-sm`} />
                        ) : (
                            // sandbox="" blocks scripts, forms and navigation in user-supplied HTML.
                            <iframe title="Rendered preview" sandbox="" srcDoc={preview} className="h-[34rem] w-full rounded-xl border border-slate-200 bg-white dark:border-slate-700" />
                        )}
                    </div>
                </div>
            </Panel>
        </ToolFrame>
    );
}
