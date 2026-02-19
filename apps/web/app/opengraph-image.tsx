import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "CalQuanta | Modern Financial Calculators";
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

// Image generation
export default async function Image() {
    return new ImageResponse(
        // ImageResponse JSX element
        <div
            style={{
                fontSize: 128,
                background: "#0d141b",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 30,
                }}
            >
                <div
                    style={{
                        background: "#2563eb",
                        padding: 20,
                        borderRadius: 20,
                    }}
                >
                    <svg
                        width="100"
                        height="100"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="4" y="2" width="16" height="20" rx="2" />
                        <line x1="8" x2="16" y1="6" y2="6" />
                        <line x1="16" x2="16" y1="14" y2="14" />
                        <line x1="16" x2="16" y1="18" y2="18" />
                        <line x1="8" x2="10" y1="10" y2="10" />
                        <line x1="14" x2="16" y1="10" y2="10" />
                        <line x1="8" x2="10" y1="14" y2="14" />
                        <line x1="8" x2="10" y1="18" y2="18" />
                        <line x1="12" x2="14" y1="14" y2="14" />
                        <line x1="12" x2="14" y1="18" y2="18" />
                    </svg>
                </div>
                <span style={{ fontWeight: 800 }}>CalQuanta</span>
            </div>
            <div
                style={{
                    marginTop: 40,
                    fontSize: 48,
                    color: "#94a3b8",
                    fontWeight: 500,
                }}
            >
                Modern Financial Calculators
            </div>
        </div>,
        // ImageResponse options
        {
            ...size,
        },
    );
}
