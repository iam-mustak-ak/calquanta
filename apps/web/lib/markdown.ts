import { Lexer, marked, type Token, type Tokens } from "marked";

export interface HtmlOptions {
    breaks: boolean; // single line breaks become <br>
    fullDocument: boolean;
    title?: string;
}

export function markdownToHtml(markdown: string, { breaks, fullDocument, title = "Document" }: HtmlOptions) {
    const body = (marked.parse(markdown, { gfm: true, breaks, async: false }) as string).trim();
    if (!fullDocument) return body;
    const safeTitle = title.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!);
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle}</title>
</head>
<body>
${body}
</body>
</html>`;
}

export interface TextOptions {
    keepListMarkers: boolean;
    includeLinkUrls: boolean;
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITIES[m] ?? m);

function inline(tokens: Token[] | undefined, opts: TextOptions): string {
    if (!tokens) return "";
    return tokens
        .map((token) => {
            switch (token.type) {
                case "text":
                    return "tokens" in token && token.tokens ? inline(token.tokens, opts) : decode(token.text);
                case "escape":
                case "codespan":
                    return decode(token.text);
                case "strong":
                case "em":
                case "del":
                    return inline(token.tokens, opts);
                case "link": {
                    const label = inline(token.tokens, opts);
                    const href = (token as Tokens.Link).href;
                    return opts.includeLinkUrls && href && href !== label && !href.startsWith("#") ? `${label} (${href})` : label;
                }
                case "image":
                    return (token as Tokens.Image).text;
                case "br":
                    return "\n";
                case "html":
                    return decode(token.text.replace(/<[^>]*>/g, ""));
                default:
                    return "raw" in token ? decode(String(token.raw)) : "";
            }
        })
        .join("");
}

function block(tokens: Token[], opts: TextOptions, depth = 0): string[] {
    const out: string[] = [];
    for (const token of tokens) {
        switch (token.type) {
            case "space":
            case "def":
                break;
            case "heading":
            case "paragraph":
                out.push(inline(token.tokens, opts));
                break;
            case "text":
                out.push("tokens" in token && token.tokens ? inline(token.tokens, opts) : decode(token.text));
                break;
            case "code":
                out.push(token.text);
                break;
            case "blockquote":
                out.push(...block(token.tokens ?? [], opts, depth));
                break;
            case "hr":
                break;
            case "html": {
                const text = decode(token.text.replace(/<[^>]*>/g, "")).trim();
                if (text) out.push(text);
                break;
            }
            case "list": {
                const list = token as Tokens.List;
                const lines = list.items.map((item, i) => {
                    const marker = !opts.keepListMarkers ? "" : item.task ? (item.checked ? "[x] " : "[ ] ") : list.ordered ? `${Number(list.start || 1) + i}. ` : "• ";
                    const content = block(item.tokens, opts, depth + 1).join("\n");
                    const indent = "  ".repeat(depth);
                    return indent + marker + content.replace(/\n/g, `\n${indent}${" ".repeat(marker.length)}`);
                });
                out.push(lines.join("\n"));
                break;
            }
            case "table": {
                const table = token as Tokens.Table;
                const row = (cells: Tokens.TableCell[]) => cells.map((cell) => inline(cell.tokens, opts)).join("\t");
                out.push([row(table.header), ...table.rows.map(row)].join("\n"));
                break;
            }
            default:
                if ("text" in token && typeof token.text === "string") out.push(decode(token.text));
        }
    }
    return out;
}

/** Strips Markdown syntax and returns readable plain text, one blank line between blocks. */
export function markdownToText(markdown: string, opts: TextOptions) {
    const tokens = Lexer.lex(markdown, { gfm: true });
    return block(tokens, opts)
        .filter((part) => part.trim() !== "")
        .join("\n\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

export const SAMPLE_MARKDOWN = `# Project Notes

Write **bold**, *italic* and ~~strikethrough~~ text, \`inline code\`, and [links](https://www.calquanta.com).

## To-do list

- [x] Draft the outline
- [ ] Review with the team
- Plain bullet with a nested list:
  1. First step
  2. Second step

> Blockquotes are useful for callouts.

| Tool | Purpose |
| --- | --- |
| Word Counter | Count words |
| JSON Formatter | Format JSON |

\`\`\`js
console.log("Hello, Markdown!");
\`\`\`
`;
