import { buildLlmsTxt } from "@/lib/llms";

// llms.txt generated from site data at build time (previously a hand-maintained file in /public).
export const dynamic = "force-static";

export function GET() {
    return new Response(buildLlmsTxt(), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
