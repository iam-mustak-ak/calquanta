// Brand images rendered with next/og (Phase 6). Colours are the design tokens, written out because
// ImageResponse does not read CSS variables: navy #172d65, blue #3159a5, teal #2eaaa9, subtle bg #f7f9fc.

/** The CalQuanta keypad mark (same geometry as components/layout/Logo.tsx), drawn at `size` px. */
export function BrandMark({ size }: { size: number }) {
    const u = size / 32;
    const key = (x: number, y: number, w: number, h: number, fill: string, opacity = 1) => (
        <div
            style={{
                position: "absolute",
                left: x * u,
                top: y * u,
                width: w * u,
                height: h * u,
                borderRadius: (h > 4 ? 1.5 : 1) * u,
                background: fill,
                opacity,
            }}
        />
    );
    return (
        <div style={{ position: "relative", width: size, height: size, borderRadius: 8 * u, background: "#172d65", display: "flex" }}>
            {key(8, 7, 16, 5, "#ffffff", 0.92)}
            {key(8, 15, 4, 4, "#ffffff", 0.75)}
            {key(14, 15, 4, 4, "#ffffff", 0.75)}
            {key(20, 15, 4, 4, "#2eaaa9")}
            {key(8, 21, 4, 4, "#ffffff", 0.75)}
            {key(14, 21, 4, 4, "#ffffff", 0.75)}
            {key(20, 21, 4, 4, "#ffffff", 0.75)}
        </div>
    );
}

/** 1200×630 social sharing card. Text states only what the site is; no claims or statistics. */
export function SocialCard() {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "#f7f9fc",
                padding: "72px 80px",
                fontFamily: "sans-serif",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <BrandMark size={96} />
                <div style={{ fontSize: 56, fontWeight: 700, color: "#172d65", letterSpacing: -1 }}>CalQuanta</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ fontSize: 64, fontWeight: 700, color: "#172033", lineHeight: 1.1, letterSpacing: -1.5 }}>
                    Free online calculators with the formulas shown
                </div>
                <div style={{ fontSize: 32, color: "#5e6a7d" }}>Finance · Health · Dates &amp; time · Technology · Science · Education</div>
            </div>
            <div style={{ display: "flex", height: 10, width: "100%", background: "#3159a5", borderRadius: 5 }} />
        </div>
    );
}
