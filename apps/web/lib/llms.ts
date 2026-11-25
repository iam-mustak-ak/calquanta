import { toolsData, type ToolDomain } from "@/data/tools";
import { statesData } from "@/data/states";
import { articlesUnderReview, blogTopics, getPostsByTopic } from "@/data/blog";
import { getCalculationMethod } from "@/data/calculation-methods";

/**
 * llms.txt (https://llmstxt.org) and llms-full.txt, generated from the site's data so they always list the
 * current calculators and guides. Served by app/llms.txt/route.ts and app/llms-full.txt/route.ts.
 */
const SITE = "https://www.calquanta.com";

const domainSections: { domain: ToolDomain; heading: string }[] = [
    { domain: "Personal Finance", heading: "Finance calculators" },
    { domain: "Health & Fitness", heading: "Health and fitness calculators" },
    { domain: "Date & Time", heading: "Date and time calculators" },
    { domain: "Science", heading: "Science calculators" },
    { domain: "Technology", heading: "Technology tools" },
    { domain: "Education", heading: "Education" },
];

const infoPages = [
    { href: "/about", title: "About CalQuanta", note: "What the site offers and how its calculators work." },
    { href: "/about#methodology", title: "Methodology", note: "Calculation methods, assumptions, and references." },
    { href: "/editorial-policy", title: "Editorial policy", note: "How guides are researched, dated, sourced and corrected." },
    { href: "/content-review-policy", title: "Content review policy", note: "How calculator formulas and examples are checked." },
    { href: "/disclaimer", title: "Disclaimer", note: "Limits of calculator results and guides." },
    { href: "/privacy-policy", title: "Privacy policy", note: "What the site collects and stores." },
    { href: "/terms-of-service", title: "Terms of service", note: "Terms for using the site." },
];

const HEADER = [
    "# CalQuanta",
    "",
    "> CalQuanta provides free browser-based calculators and practical guides for finance, health and fitness, dates and time, science, technology, and education.",
    "",
    "The canonical website is https://www.calquanta.com/. Calculators use adjustable inputs to produce estimates or conversions. Their explanations and related guides describe formulas, assumptions, examples, and limitations. Financial and health estimates do not replace individual professional advice. State mortgage defaults are illustrative inputs rather than verified current statewide averages or lender quotes.",
];

const link = (title: string, href: string, note?: string) => `- [${title}](${SITE}${href})${note ? `: ${note}` : ""}`;

/** Concise index: what the site is and where everything lives. */
export function buildLlmsTxt(): string {
    const lines = [
        ...HEADER,
        "",
        "The links below point to the site's public HTML pages. Read the relevant page for current inputs, supported options, and methodology. A longer version with each calculator's formula, worked example and assumptions is at https://www.calquanta.com/llms-full.txt.",
        "",
        "## Site overview",
        "",
        link("Calculator directory", "/tools", "Browse and search the available tools."),
        link("Calculator guides", "/blog", "Worked examples and explanations."),
        link("About and methodology", "/about#methodology", "Calculation methods, assumptions, and references."),
    ];
    for (const { domain, heading } of domainSections) {
        const tools = toolsData.filter((tool) => tool.domain === domain);
        if (!tools.length) continue;
        lines.push("", `## ${heading}`, "", ...tools.map((tool) => link(tool.title, tool.href, tool.description)));
    }
    lines.push("", "## Guides and worked examples", "");
    for (const topic of blogTopics) {
        for (const post of getPostsByTopic(topic.slug).filter((p) => !articlesUnderReview.has(p.slug))) {
            lines.push(link(post.title, `/blog/${post.slug}`, post.description));
        }
    }
    lines.push(
        "",
        "## Optional",
        "",
        ...infoPages.map((page) => link(page.title, page.href, page.note)),
        link("Full text for language models", "/llms-full.txt", "Formulas, worked examples and assumptions for each calculator."),
        link("XML sitemap", "/sitemap.xml", "Complete list of published canonical pages."),
        link("Robots file", "/robots.txt", "Crawler access directives."),
        "",
    );
    return lines.join("\n");
}

/** Full version: every calculator with its documented method, plus every guide's summary and dates. */
export function buildLlmsFullTxt(): string {
    const lines = [
        ...HEADER,
        "",
        "This is the full-text companion to https://www.calquanta.com/llms.txt. For each calculator it gives the description and, where the page documents one, the formula, variables, a worked example produced by the calculator's own code, and its assumptions. The calculator pages remain the authoritative source.",
    ];
    for (const { domain, heading } of domainSections) {
        const tools = toolsData.filter((tool) => tool.domain === domain);
        if (!tools.length) continue;
        lines.push("", `## ${heading}`);
        for (const tool of tools) {
            lines.push("", `### ${tool.title}`, "", `URL: ${SITE}${tool.href}`, "", tool.description);
            const method = getCalculationMethod(tool.href);
            if (method) {
                lines.push("", `#### ${method.title}`, "", method.intro, "", "Formulas:");
                lines.push(...method.formulas.map((f) => `- ${f.label}: ${f.expression}`));
                if (method.variables.length) {
                    lines.push("", "Variables:", ...method.variables.map((v) => `- ${v.symbol}: ${v.meaning}`));
                }
                lines.push("", `Worked example: ${method.example.scenario}`, ...method.example.steps.map((step) => `- ${step}`), `Result: ${method.example.result}`);
                if (method.notes.length) lines.push("", "Assumptions and limitations:", ...method.notes.map((note) => `- ${note}`));
            }
            if (tool.href === "/tools/mortgage-calculator") {
                lines.push(
                    "",
                    `State versions (${statesData.length}) use illustrative state defaults for property tax and insurance: ${statesData
                        .map((state) => `${state.name} (${SITE}/tools/mortgage-calculator/${state.slug})`)
                        .join(", ")}.`,
                );
            }
        }
    }
    lines.push("", "## Guides and worked examples");
    for (const topic of blogTopics) {
        const posts = getPostsByTopic(topic.slug).filter((p) => !articlesUnderReview.has(p.slug));
        if (!posts.length) continue;
        lines.push("", `### ${topic.label}`);
        for (const post of posts) {
            const updated = post.updatedAt && post.updatedAt !== post.date ? `, updated ${post.updatedAt}` : "";
            lines.push("", `#### ${post.title}`, "", `URL: ${SITE}/blog/${post.slug}`, `Published ${post.date}${updated}. ${post.readTime}.`, "", post.description);
        }
    }
    lines.push("", "## Site information", "", ...infoPages.map((page) => link(page.title, page.href, page.note)), "");
    return lines.join("\n");
}

