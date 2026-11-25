import { buildLlmsFullTxt } from "@/lib/llms";

// Full-text companion to /llms.txt: every calculator's documented method and every guide's summary.
export const dynamic = "force-static";

export function GET() {
    return new Response(buildLlmsFullTxt(), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
