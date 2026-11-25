import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-image";

// 512×512 PNG logo for Organization structured data (Google requires a raster or SVG logo of at least
// 112×112; the previous value was /favicon.ico). Rendered once at build time.
export const dynamic = "force-static";

export function GET() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
                <BrandMark size={448} />
            </div>
        ),
        { width: 512, height: 512 },
    );
}
