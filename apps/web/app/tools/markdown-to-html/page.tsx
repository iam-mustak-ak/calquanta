import Link from "next/link";
import { MarkdownToHtml } from "@/components/calculators/MarkdownToHtml";
import { ContentBlock, SimpleTable, ToolPageShell, toolMetadata } from "@/components/tools/ToolPageShell";

const path = "/tools/markdown-to-html";
export const metadata = toolMetadata(path);

export default function Page() {
    return (
        <ToolPageShell
            path={path}
            title="Markdown to HTML Converter"
            tool={<MarkdownToHtml />}
            faqs={[
                {
                    question: "Which Markdown syntax is supported?",
                    answer: "CommonMark plus GitHub Flavored Markdown (GFM): headings, emphasis, links, images, lists, blockquotes, code blocks, tables, task lists, strikethrough and autolinks.",
                },
                {
                    question: "What does Full HTML document do?",
                    answer: "It wraps the converted HTML in a complete page with a doctype, head, UTF-8 charset, viewport tag and a title taken from your first heading, ready to save as an .html file. Leave it off to get an HTML fragment for a CMS or email template.",
                },
                {
                    question: "Is raw HTML in my Markdown kept?",
                    answer: "Yes. Markdown allows inline HTML, and it is passed through to the output. The preview runs in a locked-down sandbox, so scripts in the preview cannot run. Sanitize HTML from untrusted users before publishing it on a website.",
                },
                {
                    question: "Is my Markdown uploaded?",
                    answer: "No. Conversion runs in your browser with the open-source marked library. Nothing you type is sent to a server.",
                },
            ]}
        >
            <ContentBlock heading="Markdown to HTML cheat sheet">
                <SimpleTable
                    headers={["Markdown", "HTML"]}
                    rows={[
                        ["# Heading", "<h1>Heading</h1>"],
                        ["**bold**", "<strong>bold</strong>"],
                        ["*italic*", "<em>italic</em>"],
                        ["[text](https://example.com)", '<a href="https://example.com">text</a>'],
                        ["![alt](image.png)", '<img src="image.png" alt="alt">'],
                        ["- item", "<ul><li>item</li></ul>"],
                        ["`code`", "<code>code</code>"],
                        ["> quote", "<blockquote><p>quote</p></blockquote>"],
                    ]}
                />
                <p>
                    Need plain text instead? Use <Link className="text-brand underline" href="/tools/markdown-to-text">Markdown to Text</Link>. Check length with the <Link className="text-brand underline" href="/tools/word-counter">Word Counter</Link>.
                </p>
            </ContentBlock>
        </ToolPageShell>
    );
}
