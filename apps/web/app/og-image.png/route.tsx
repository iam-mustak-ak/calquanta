import { ImageResponse } from "next/og";
import { SocialCard } from "@/lib/brand-image";

// Site-wide 1200×630 social sharing image at the URL pages already reference (/og-image.png).
// Phase 6: replaces public/og-image.png, which was a 200×512 portrait image declared everywhere as 1200×630.
export const dynamic = "force-static";

export function GET() {
    return new ImageResponse(<SocialCard />, { width: 1200, height: 630 });
}
