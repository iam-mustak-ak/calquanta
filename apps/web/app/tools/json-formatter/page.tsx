import Link from "next/link";
import { JsonFormatter } from "@/components/calculators/JsonFormatter";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/json-formatter";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="JSON Formatter"
            tool={<JsonFormatter />}
            faqs={[
                {
                    question: "Is my JSON sent to a server?",
                    answer: "No. Parsing and formatting use your browser's built-in JSON engine, so API responses, tokens and configuration files never leave your device.",
                },
                {
                    question: "What are the most common JSON errors?",
                    answer: "Trailing commas after the last item, single quotes instead of double quotes, unquoted keys, comments, and missing commas between items. JSON allows none of these. The error message shows the line and column to check.",
                },
                {
                    question: "What is the difference between beautify and minify?",
                    answer: "Beautifying adds line breaks and indentation so people can read the structure. Minifying removes all unnecessary whitespace to make the smallest payload for APIs and storage. Both contain exactly the same data.",
                },
                {
                    question: "Why sort keys?",
                    answer: "Object key order has no meaning in JSON, so sorting keys alphabetically makes two documents easier to compare in a diff or code review.",
                },
            ]}
        >
            <ContentBlock heading="How to format and validate JSON">
                <p>
                    Paste or type JSON in the input box. The formatter validates it as you type and shows the beautified result with 2-space, 4-space or tab indentation, or a minified single line. If the JSON is invalid, you will see the error and the line and column where parsing stopped. Copy the result with one click.
                </p>
                <p>
                    More developer tools: <Link className="text-brand underline" href="/tools/base64-encoder-decoder">Base64 Encoder/Decoder</Link>, <Link className="text-brand underline" href="/tools/uuid-generator">UUID Generator</Link> and <Link className="text-brand underline" href="/tools/unix-timestamp-converter">Unix Timestamp Converter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
