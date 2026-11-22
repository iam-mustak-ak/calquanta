"use client";

import { useState } from "react";
import { CopyButton, Field, INPUT_CLASS, Panel, ResultPanel, ToolFrame } from "@/components/tools/ToolUi";
import { contrastRatio, mix, parseColor, rgbToCmyk, rgbToHex, rgbToHsl, rgbToHsv, type Rgb } from "@/lib/color";

const WHITE: Rgb = { r: 255, g: 255, b: 255 };
const BLACK: Rgb = { r: 0, g: 0, b: 0 };

function Contrast({ fg, bg, label }: { fg: Rgb; bg: Rgb; label: string }) {
    const ratio = contrastRatio(fg, bg);
    const pass = (min: number) => (ratio >= min ? "Pass" : "Fail");
    return (
        <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <div className="rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: rgbToHex(bg), color: rgbToHex(fg) }}>
                Sample text on {label}
            </div>
            <p className="mt-2 text-sm font-bold">{ratio.toFixed(2)}:1</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">AA normal {pass(4.5)} · AA large {pass(3)} · AAA {pass(7)}</p>
        </div>
    );
}

export function ColorConverter() {
    const [text, setText] = useState("#2563EB");
    const [last, setLast] = useState<Rgb>({ r: 37, g: 99, b: 235 });
    const parsed = parseColor(text);
    const rgb = parsed ?? last;
    if (parsed && (parsed.r !== last.r || parsed.g !== last.g || parsed.b !== last.b)) setLast(parsed);

    const hex = rgbToHex(rgb);
    const hsl = rgbToHsl(rgb);
    const hsv = rgbToHsv(rgb);
    const cmyk = rgbToCmyk(rgb);
    const formats = [
        { label: "HEX", value: hex },
        { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
        { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
        { label: "HSV / HSB", value: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` },
        { label: "CMYK", value: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` },
    ];
    const shades = [0.8, 0.6, 0.4, 0.2, 0, -0.2, -0.4, -0.6].map((t) => (t >= 0 ? mix(rgb, WHITE, t) : mix(rgb, BLACK, -t)));

    return (
        <ToolFrame
            title="Color Converter"
            intro="Convert colors between HEX, RGB, HSL, HSV and CMYK. Pick a color or paste any CSS color value, check WCAG contrast against white and black, and get tints and shades."
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <Panel>
                    <div className="grid grid-cols-[5rem_1fr] items-end gap-4">
                        <label className="block space-y-2 text-sm font-semibold">
                            <span>Picker</span>
                            <input type="color" value={hex.toLowerCase()} onChange={(e) => setText(e.target.value.toUpperCase())} className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-transparent dark:border-slate-700" />
                        </label>
                        <Field label="HEX, RGB or HSL value">
                            <input value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} className={`${INPUT_CLASS} font-mono`} />
                        </Field>
                    </div>
                    {!parsed && <p className="text-sm text-red-600">Use a format like #2563EB, rgb(37, 99, 235) or hsl(221, 83%, 53%).</p>}
                    <div className="h-32 rounded-2xl border border-slate-200 dark:border-slate-800" style={{ background: hex }} aria-label={`Color swatch ${hex}`} role="img" />
                    <div>
                        <p className="mb-2 text-sm font-semibold">Tints and shades</p>
                        <div className="grid grid-cols-8 overflow-hidden rounded-xl">
                            {shades.map((shade, i) => {
                                const h = rgbToHex(shade);
                                return <button key={i} type="button" title={h} aria-label={`Use ${h}`} onClick={() => setText(h)} className="h-10" style={{ background: h }} />;
                            })}
                        </div>
                    </div>
                </Panel>

                <ResultPanel>
                    <h2 className="text-lg font-bold">Color values</h2>
                    <dl className="space-y-2">
                        {formats.map((f) => (
                            <div key={f.label} className="flex items-center justify-between gap-3">
                                <dt className="w-24 shrink-0 text-sm text-slate-600 dark:text-slate-400">{f.label}</dt>
                                <dd className="min-w-0 flex-1 truncate font-mono text-sm font-semibold">{f.value}</dd>
                                <CopyButton text={f.value} />
                            </div>
                        ))}
                    </dl>
                    <h3 className="pt-2 text-sm font-bold">WCAG contrast</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Contrast fg={rgb} bg={WHITE} label="white" />
                        <Contrast fg={rgb} bg={BLACK} label="black" />
                    </div>
                </ResultPanel>
            </div>
        </ToolFrame>
    );
}
