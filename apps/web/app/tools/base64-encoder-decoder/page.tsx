import Link from "next/link";
import { Base64Tool } from "@/components/calculators/Base64Tool";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/base64-encoder-decoder";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Base64 Encoder & Decoder"
            tool={<Base64Tool />}
            faqs={[
                {
                    question: "What is Base64 encoding?",
                    answer: "Base64 represents binary data using 64 printable characters: A–Z, a–z, 0–9, + and /. It lets you send any bytes through systems that only handle text, such as email, JSON, URLs and HTTP headers. Every 3 bytes become 4 characters, so encoded data is about 33% larger.",
                },
                {
                    question: "Is Base64 encryption?",
                    answer: "No. Base64 is an encoding, not encryption. Anyone can decode it instantly, so never use it to protect passwords or secrets.",
                },
                {
                    question: "What is URL-safe Base64?",
                    answer: "Standard Base64 uses + and /, which have special meanings in URLs. URL-safe Base64 (RFC 4648 §5) replaces them with - and _ and usually drops the = padding. JSON Web Tokens use this format.",
                },
                {
                    question: "Why does decoding show an error about UTF-8?",
                    answer: "The Base64 decoded correctly, but the bytes are not readable text. It is probably binary data such as an image, PDF or compressed file.",
                },
            ]}
        >
            <ContentBlock heading="How to encode or decode Base64">
                <p>
                    Choose Encode to turn text into Base64, or Decode to turn Base64 back into text. The result updates as you type. Use Swap to send the output back to the input and reverse the direction. Text is converted to UTF-8 bytes first, so emoji and non-English characters round-trip correctly.
                </p>
                <p>
                    Example: <code>Hello</code> encodes to <code>SGVsbG8=</code>. Also try the <Link className="text-brand underline" href="/tools/json-formatter">JSON Formatter</Link> and the <Link className="text-brand underline" href="/tools/binary-converter">Binary Converter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
