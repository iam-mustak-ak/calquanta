import Link from "next/link";
import { UuidGenerator } from "@/components/calculators/UuidGenerator";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/uuid-generator";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="UUID Generator"
            tool={<UuidGenerator />}
            faqs={[
                {
                    question: "What is a UUID?",
                    answer: "A UUID (universally unique identifier), also called a GUID, is a 128-bit ID written as 32 hexadecimal digits in five groups, such as 3f2b8c1e-9d4a-4f6b-8e21-7c5d0a9b1f34. They can be created anywhere without a central registry and are practically guaranteed not to collide.",
                },
                {
                    question: "Should I use UUID v4 or v7?",
                    answer: "Version 4 is fully random and the most widely supported. Version 7, standardized in RFC 9562 (2024), starts with a millisecond timestamp, so new IDs sort in creation order. That makes v7 a better choice for database primary keys because inserts stay index-friendly.",
                },
                {
                    question: "Can two UUIDs ever be the same?",
                    answer: "In theory, yes; in practice, no. A v4 UUID has 122 random bits. You would need to generate about 2.7 quintillion of them to reach a 50% chance of a single duplicate.",
                },
                {
                    question: "Are these UUIDs secure?",
                    answer: "They are generated with crypto.getRandomValues, your browser's cryptographically secure random source, and never leave your device. Still, use a UUID as an identifier, not as a password or secret token.",
                },
            ]}
        >
            <ContentBlock heading="UUID format">
                <p>
                    A UUID is written as <code>xxxxxxxx-xxxx-Mxxx-Nxxx-xxxxxxxxxxxx</code>. The digit at position M is the version (4 or 7), and N is the variant, which is 8, 9, a or b for standard UUIDs. The specification is{" "}
                    <a className="text-brand underline" href="https://www.rfc-editor.org/rfc/rfc9562">RFC 9562</a>.
                </p>
                <p>
                    Need random passwords instead? Use the <Link className="text-brand underline" href="/tools/password-generator">Password Generator</Link>. Also see the <Link className="text-brand underline" href="/tools/json-formatter">JSON Formatter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
