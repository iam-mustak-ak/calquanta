import Link from "next/link";
import { MarkdownToText } from "@/components/calculators/MarkdownToText";
import { ContentBlock, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/markdown-to-text";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Markdown to Text Converter"
            tool={<MarkdownToText />}
            faqs={[
                {
                    question: "How do I remove Markdown formatting?",
                    answer: "Paste your Markdown into the converter. It parses the document and outputs only the readable text: heading symbols, asterisks, underscores, backticks, link brackets and image syntax are removed, and code blocks keep their contents.",
                },
                {
                    question: "What happens to links and images?",
                    answer: "Links become their visible text. Turn on Show link URLs to keep the address in brackets after the text. Images are replaced by their alt text.",
                },
                {
                    question: "What happens to lists and tables?",
                    answer: "Lists keep bullets (•), numbers and task checkboxes unless you turn that option off, and nested lists stay indented. Table rows become lines with tab-separated cells, so you can paste them into a spreadsheet.",
                },
                {
                    question: "Why convert AI or ChatGPT output to plain text?",
                    answer: "AI chat tools often answer in Markdown. Pasting that into email, Word, social posts or forms leaves stray # and ** symbols. Converting to plain text gives you clean copy you can paste anywhere.",
                },
            ]}
        >
            <ContentBlock heading="When to convert Markdown to plain text">
                <p>
                    Use plain text when the destination does not render Markdown: SMS and chat apps, email clients, form fields, product descriptions, captions, text-to-speech, or search indexes. The converter uses a real Markdown parser rather than simple find-and-replace, so edge cases such as escaped characters, nested emphasis and code with asterisks come out correctly.
                </p>
                <p>
                    Want formatted output instead? Use <Link className="text-brand underline" href="/tools/markdown-to-html">Markdown to HTML</Link>. Count the result with the <Link className="text-brand underline" href="/tools/word-counter">Word Counter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
